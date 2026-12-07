// app/api/youtube-videos/route.ts
// Full video lists for the Hosanna mobile app ("Load more" in Lives, ఉదయకాల, Messages).
// GET /api/youtube-videos?playlistId=...&pageToken=...
//   → { items: [{ id, title, published }], next: string | null }
// - Only this channel's playlists, and only videos uploaded by this channel.
// - Uses the existing YOUTUBE_API_KEY on the server (never sent to the app).
// - Cached (10 min per page) so many app users cost almost no YouTube quota.
import { NextResponse } from 'next/server'

const CHANNEL_ID = 'UCZuibMo8JKmAsIfIT6QFY9Q'
const API_KEY = process.env.YOUTUBE_API_KEY
const CHANNEL_SUFFIX = CHANNEL_ID.slice(2)

type Item = { id: string; title: string; published: string }

const json = (body: unknown, status = 200, cache = true) =>
  NextResponse.json(body, {
    status,
    headers: cache ? { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=3600' } : { 'Cache-Control': 'no-store' },
  })

/** The channel's automatic lists (uploads, lives, shorts) or a playlist owned by the channel. */
async function isChannelPlaylist(playlistId: string): Promise<boolean> {
  if (/^UU(LV|SH)?/.test(playlistId) && playlistId.endsWith(CHANNEL_SUFFIX)) return true
  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/playlists?part=snippet&id=${encodeURIComponent(playlistId)}&key=${API_KEY}`,
    { next: { revalidate: 86400 } },
  )
  const data = await res.json()
  return data?.items?.[0]?.snippet?.channelId === CHANNEL_ID
}

export async function GET(request: Request) {
  try {
    if (!API_KEY) return json({ error: 'Not configured' }, 503, false)

    const { searchParams } = new URL(request.url)
    const playlistId = searchParams.get('playlistId') || ''
    const pageToken = searchParams.get('pageToken') || ''
    if (!/^[\w-]{10,64}$/.test(playlistId) || (pageToken && !/^[\w-]{1,128}$/.test(pageToken))) {
      return json({ error: 'Bad request' }, 400, false)
    }
    if (!(await isChannelPlaylist(playlistId))) return json({ error: 'Not allowed' }, 403, false)

    const qs = new URLSearchParams({ part: 'snippet,contentDetails', playlistId, maxResults: '50', key: API_KEY })
    if (pageToken) qs.set('pageToken', pageToken)
    const res = await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?${qs}`, { next: { revalidate: 600 } })
    const data = await res.json()
    if (data.error) return json({ error: 'YouTube error' }, 502, false)

    const items: Item[] = (data.items ?? [])
      .filter((i: any) => i.snippet?.videoOwnerChannelId === CHANNEL_ID)
      .map((i: any) => ({
        id: i.contentDetails?.videoId ?? i.snippet?.resourceId?.videoId ?? '',
        title: i.snippet?.title ?? '',
        published: i.contentDetails?.videoPublishedAt ?? i.snippet?.publishedAt ?? '',
      }))
      .filter((v: Item) => v.id && v.title !== 'Private video' && v.title !== 'Deleted video')

    return json({ items, next: data.nextPageToken ?? null })
  } catch {
    return json({ error: 'Server error' }, 500, false)
  }
}
