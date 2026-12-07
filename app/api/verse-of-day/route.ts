// app/api/verse-of-day/route.ts
// Verse of the Day chosen in /admin, read by the Hosanna mobile app.
//   GET    → { today, verses: [{ date, code, chapter, verse, note?, updatedAt }] }   (today and upcoming)
//   POST   { date, code, chapter, verse, note? }   → set the verse for a date (YYYY-MM-DD, India time)
//   DELETE { date }                                → remove it (the app then shows its automatic verse)
// Days without a chosen verse use the app's built-in 365-verse list.
import { BlobNotFoundError, head, put } from '@vercel/blob'
import { mkdir, readFile, writeFile } from 'fs/promises'
import path from 'path'
import { NextRequest, NextResponse } from 'next/server'
import { bookByCode } from '@/lib/bible-books'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export type VerseEntry = { date: string; code: string; chapter: number; verse: number; note?: string; updatedAt: string }

const USE_BLOB = !!process.env.BLOB_READ_WRITE_TOKEN
const BLOB_PATH = 'hosanna/verse-of-day/schedule.json'
const DATA_FILE = path.join(process.cwd(), 'data', 'verse-of-day.json')
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

/** Today's date in India (YYYY-MM-DD). */
const todayIST = (offsetDays = 0) => new Date(Date.now() + 330 * 60_000 + offsetDays * 86_400_000).toISOString().slice(0, 10)

async function readAll(): Promise<VerseEntry[]> {
  if (!USE_BLOB) {
    try {
      return JSON.parse(await readFile(DATA_FILE, 'utf8'))
    } catch {
      return []
    }
  }
  try {
    const meta = await head(BLOB_PATH)
    const res = await fetch(`${meta.url}?t=${Date.now()}`, { cache: 'no-store' })
    return res.ok ? ((await res.json()) as VerseEntry[]) : []
  } catch (err) {
    if (err instanceof BlobNotFoundError) return []
    throw err
  }
}

async function writeAll(items: VerseEntry[]) {
  // keep the last 30 days and everything ahead, sorted by date
  const keepFrom = todayIST(-30)
  const list = items.filter((v) => v.date >= keepFrom).sort((a, b) => a.date.localeCompare(b.date))
  const json = JSON.stringify(list)
  if (USE_BLOB) {
    await put(BLOB_PATH, json, {
      access: 'public',
      contentType: 'application/json',
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 60,
    })
  } else {
    await mkdir(path.dirname(DATA_FILE), { recursive: true })
    await writeFile(DATA_FILE, json, 'utf8')
  }
  return list
}

function validate(body: Record<string, unknown>): VerseEntry | string {
  const date = String(body.date ?? '')
  const code = String(body.code ?? '')
  const chapter = Number(body.chapter)
  const verse = Number(body.verse)
  const note = String(body.note ?? '').trim().slice(0, 120)
  if (!DATE_RE.test(date) || Number.isNaN(Date.parse(date))) return 'Please choose a valid date.'
  const book = bookByCode(code)
  if (!book) return 'Please choose a book.'
  if (!Number.isInteger(chapter) || chapter < 1 || chapter > book.verses.length) return `${book.en} has ${book.verses.length} chapters.`
  const max = book.verses[chapter - 1]
  if (!Number.isInteger(verse) || verse < 1 || verse > max) return `${book.en} ${chapter} has ${max} verses.`
  return { date, code, chapter, verse, ...(note ? { note } : {}), updatedAt: new Date().toISOString() }
}

export async function GET(request: NextRequest) {
  try {
    const today = todayIST()
    const from = todayIST(-1) // include yesterday for phones in other time zones
    const verses = (await readAll()).filter((v) => v.date >= from)
    const fresh = request.nextUrl.searchParams.has('fresh') // admin panel wants the latest copy
    return NextResponse.json(
      { today, verses },
      { headers: { 'Cache-Control': fresh ? 'no-store' : 'public, s-maxage=900, stale-while-revalidate=86400' } },
    )
  } catch (err) {
    console.error('[verse GET]', err)
    return NextResponse.json({ today: todayIST(), verses: [] }, { headers: { 'Cache-Control': 'no-store' } })
  }
}

export async function POST(request: NextRequest) {
  try {
    const entry = validate(await request.json())
    if (typeof entry === 'string') return NextResponse.json({ error: entry }, { status: 400 })
    const all = (await readAll()).filter((v) => v.date !== entry.date)
    const list = await writeAll([...all, entry])
    return NextResponse.json({ verse: entry, verses: list }, { status: 201 })
  } catch (err) {
    console.error('[verse POST]', err)
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Server error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { date } = await request.json()
    if (!DATE_RE.test(String(date ?? ''))) return NextResponse.json({ error: 'date required' }, { status: 400 })
    const list = await writeAll((await readAll()).filter((v) => v.date !== date))
    return NextResponse.json({ verses: list })
  } catch (err) {
    console.error('[verse DELETE]', err)
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Server error' }, { status: 500 })
  }
}
