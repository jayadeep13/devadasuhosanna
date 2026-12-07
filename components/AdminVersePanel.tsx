'use client'

import { useEffect, useMemo, useState } from 'react'
import { BIBLE_BOOKS, bookByCode } from '@/lib/bible-books'

type VerseEntry = { date: string; code: string; chapter: number; verse: number; note?: string; updatedAt: string }

const todayIST = () => new Date(Date.now() + 330 * 60_000).toISOString().slice(0, 10)

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })
}

const refText = (v: { code: string; chapter: number; verse: number }) => {
  const b = bookByCode(v.code)
  return b ? { te: `${b.te} ${v.chapter}:${v.verse}`, en: `${b.en} ${v.chapter}:${v.verse}` } : { te: '', en: v.code }
}

// ─── Verse of the Day (mobile app) ───────────────────────────────────────────
export default function AdminVersePanel() {
  const [verses, setVerses] = useState<VerseEntry[]>([])
  const [date, setDate] = useState(todayIST)
  const [code, setCode] = useState('PSA')
  const [chapter, setChapter] = useState(23)
  const [verse, setVerse] = useState(1)
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  const book = useMemo(() => bookByCode(code) ?? BIBLE_BOOKS[0], [code])
  const maxVerse = book.verses[chapter - 1] ?? 1
  const today = todayIST()

  const load = async () => {
    try {
      const r = await fetch('/api/verse-of-day?fresh=1', { cache: 'no-store' })
      const d = await r.json()
      setVerses(d.verses || [])
    } catch {
      setVerses([])
    }
  }

  useEffect(() => {
    load()
  }, [])

  const chooseBook = (c: string) => {
    setCode(c)
    setChapter(1)
    setVerse(1)
  }

  const edit = (v: VerseEntry) => {
    setDate(v.date)
    setCode(v.code)
    setChapter(v.chapter)
    setVerse(v.verse)
    setNote(v.note ?? '')
    setMsg(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setMsg(null)
    try {
      const r = await fetch('/api/verse-of-day', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date, code, chapter, verse, note }),
      })
      const d = await r.json()
      if (!r.ok) throw new Error(d.error || 'Could not save.')
      setVerses((d.verses || []).filter((v: VerseEntry) => v.date >= today))
      setMsg({ ok: true, text: `Saved: ${refText({ code, chapter, verse }).en} on ${formatDate(date)}.` })
      setNote('')
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : 'Could not save.' })
    } finally {
      setBusy(false)
    }
  }

  const remove = async (v: VerseEntry) => {
    if (!confirm(`Remove the verse for ${formatDate(v.date)}? The app will show its automatic verse that day.`)) return
    const r = await fetch('/api/verse-of-day', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date: v.date }),
    })
    const d = await r.json().catch(() => ({}))
    if (r.ok) setVerses((d.verses || []).filter((x: VerseEntry) => x.date >= today))
  }

  const upcoming = verses.filter((v) => v.date >= today)
  const ref = refText({ code, chapter, verse })

  return (
    <div>
      <form onSubmit={save} className="mb-12 overflow-hidden rounded-[1.75rem] bg-white shadow-[0_24px_70px_rgba(33,25,20,0.12)]">
        <div className="bg-gradient-to-r from-amber-500 to-red-600 p-8 text-white">
          <p className="font-modern text-xs font-extrabold uppercase tracking-[0.22em] text-white/80">Mobile App</p>
          <h2 className="mt-2 font-display text-4xl font-black">Verse of the Day</h2>
          <p className="mt-1 font-modern text-sm text-white/80">
            Choose the verse shown on the app&apos;s Home screen for any date. The app shows it in Telugu and English.
            Days you don&apos;t set use the app&apos;s automatic verse (365 verses, one per day).
          </p>
        </div>

        <div className="grid gap-5 p-8 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <label className="mb-2 block font-modern text-xs font-extrabold uppercase tracking-[0.18em] text-[#6f5b51]">Date *</label>
            <input type="date" value={date} min={today} onChange={(e) => setDate(e.target.value)} className="premium-input w-full" required />
          </div>
          <div className="lg:col-span-1">
            <label className="mb-2 block font-modern text-xs font-extrabold uppercase tracking-[0.18em] text-[#6f5b51]">Book *</label>
            <select value={code} onChange={(e) => chooseBook(e.target.value)} className="premium-input w-full">
              {BIBLE_BOOKS.map((b) => (
                <option key={b.code} value={b.code}>
                  {b.te} · {b.en}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-2 block font-modern text-xs font-extrabold uppercase tracking-[0.18em] text-[#6f5b51]">Chapter *</label>
            <select
              value={chapter}
              onChange={(e) => {
                setChapter(Number(e.target.value))
                setVerse(1)
              }}
              className="premium-input w-full"
            >
              {book.verses.map((_, i) => (
                <option key={i} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-2 block font-modern text-xs font-extrabold uppercase tracking-[0.18em] text-[#6f5b51]">Verse *</label>
            <select value={verse} onChange={(e) => setVerse(Number(e.target.value))} className="premium-input w-full">
              {Array.from({ length: maxVerse }, (_, i) => (
                <option key={i} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </div>
          <div className="lg:col-span-4">
            <label className="mb-2 block font-modern text-xs font-extrabold uppercase tracking-[0.18em] text-[#6f5b51]">
              Note (optional, for your reference)
            </label>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={120}
              placeholder="e.g. Christmas service theme"
              className="premium-input w-full"
            />
          </div>

          <div className="rounded-2xl bg-amber-50 p-5 lg:col-span-4">
            <p className="font-modern text-[10px] font-extrabold uppercase tracking-widest text-amber-700">Selected</p>
            <p className="mt-1 text-xl font-bold text-[#211914]">{ref.te}</p>
            <p className="font-modern text-sm font-semibold text-[#6f5b51]">
              {ref.en} · {formatDate(date)}
            </p>
          </div>

          <button disabled={busy} className="btn-gold rounded-full py-4 disabled:opacity-60 lg:col-span-4">
            {busy ? 'Please wait...' : 'Save Verse of the Day'}
          </button>
          {msg && <p className={`font-modern text-sm font-bold lg:col-span-4 ${msg.ok ? 'text-green-600' : 'text-[#e11d48]'}`}>{msg.text}</p>}
          <p className="font-modern text-xs text-[#9f8f87] lg:col-span-4">
            Changes reach the app within about 15 minutes. Tip: set the next few days ahead of time.
          </p>
        </div>
      </form>

      <div className="mb-4">
        <p className="font-modern text-xs font-extrabold uppercase tracking-[0.18em] text-[#6f5b51]">Scheduled verses ({upcoming.length})</p>
        <p className="mt-1 font-modern text-sm text-[#9f8f87]">Tap Edit to change a day, or Remove to go back to the automatic verse.</p>
      </div>
      {upcoming.length === 0 ? (
        <p className="rounded-[1.5rem] bg-white p-8 text-center font-modern text-sm font-semibold text-[#9f8f87] shadow">
          No verses scheduled. The app is showing its automatic verse each day.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((v) => {
            const r = refText(v)
            return (
              <article key={v.date} className="relative rounded-[1.5rem] bg-white p-6 shadow-[0_18px_45px_rgba(33,25,20,0.12)]">
                {v.date === today && (
                  <span className="absolute right-4 top-4 rounded-full bg-amber-500 px-3 py-1 font-modern text-[10px] font-extrabold uppercase tracking-widest text-white">
                    Today
                  </span>
                )}
                <p className="font-modern text-[10px] font-extrabold uppercase tracking-widest text-amber-600">{formatDate(v.date)}</p>
                <p className="mt-2 text-lg font-bold text-[#211914]">{r.te}</p>
                <p className="font-modern text-sm font-semibold text-[#6f5b51]">{r.en}</p>
                {v.note && <p className="mt-2 font-modern text-sm text-[#9f8f87]">{v.note}</p>}
                <div className="mt-4 flex gap-2">
                  <button type="button" onClick={() => edit(v)} className="rounded-full bg-[#211914] px-4 py-2 font-modern text-xs font-extrabold uppercase tracking-widest text-white">
                    Edit
                  </button>
                  <button type="button" onClick={() => remove(v)} className="rounded-full bg-[#e11d48]/10 px-4 py-2 font-modern text-xs font-extrabold uppercase tracking-widest text-[#e11d48]">
                    Remove
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
