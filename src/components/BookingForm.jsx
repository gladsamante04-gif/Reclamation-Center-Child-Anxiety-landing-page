import { useEffect, useMemo, useRef, useState } from 'react'

const LEAD_URL = 'https://www.reclamationcntr.com/_functions/lead'
const SLOTS_URL = 'https://www.reclamationcntr.com/_functions/slots'
const PAGE_SLUG = 'child-anxiety'
const ET_TZ = 'America/New_York'

/* ───────── Eastern-time date helpers (visitor timezone never matters) ───────── */

function nowInET() {
  return new Date(new Date().toLocaleString('en-US', { timeZone: ET_TZ }))
}

function toIso(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function longLabel(d) {
  // "Friday, November 6, 2026"
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function addDays(d, n) {
  const c = new Date(d)
  c.setDate(c.getDate() + n)
  return c
}

function stripTime(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

/* ───────── time slots: hourly, Mon–Thu 9am–6pm, Fri 9am–4pm (Eastern) ───────── */

function slotsForDate(date) {
  if (!date) return []
  const dow = date.getDay() // 1–4 Mon–Thu, 5 Fri
  const lastHour = dow === 5 ? 16 : 18 // 4 PM Fri, 6 PM Mon–Thu
  const out = []
  for (let h = 9; h <= lastHour; h++) {
    const twelve = h > 12 ? h - 12 : h
    const ampm = h >= 12 ? 'PM' : 'AM'
    out.push(`${twelve}:00 ${ampm}`)
  }
  return out
}

/* ───────── phone: auto-format (954) 555-1234, cap 10 digits ───────── */

function formatPhone(raw) {
  const d = raw.replace(/\D/g, '').slice(0, 10)
  if (d.length === 0) return ''
  if (d.length < 4) return `(${d}`
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}

function phoneError(raw) {
  const d = raw.replace(/\D/g, '')
  if (d.length !== 10) return 'Please enter a 10-digit US phone number.'
  if (d[0] === '0' || d[0] === '1') return 'That area code doesn\u2019t look right. It can\u2019t start with 0 or 1.'
  if (d[3] === '0' || d[3] === '1') return 'That phone number doesn\u2019t look right. Please double-check it.'
  return null
}

/* ───────── pop-up calendar ───────── */

function CalendarPopup({ minDate, maxDate, selected, onPick, onClose }) {
  const [view, setView] = useState(() => {
    const base = selected || minDate
    return new Date(base.getFullYear(), base.getMonth(), 1)
  })
  const ref = useRef(null)

  useEffect(() => {
    function onDoc(e) {
      if (ref.current && !ref.current.contains(e.target)) onClose()
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [onClose])

  const monthLabel = view.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const firstDow = view.getDay()
  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate()

  const canPrev = new Date(view.getFullYear(), view.getMonth(), 1) > new Date(minDate.getFullYear(), minDate.getMonth(), 1)
  const canNext = new Date(view.getFullYear(), view.getMonth() + 1, 1) <= new Date(maxDate.getFullYear(), maxDate.getMonth(), 1)

  const cells = []
  for (let i = 0; i < firstDow; i++) cells.push(null)
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(new Date(view.getFullYear(), view.getMonth(), day))
  }

  function selectable(d) {
    if (!d) return false
    const dow = d.getDay()
    if (dow === 0 || dow === 6) return false // Mon–Fri only
    return d >= minDate && d <= maxDate
  }

  return (
    <div
      ref={ref}
      className="absolute z-30 mt-2 w-full max-w-xs rounded-3xl border-2 border-sky bg-white p-4 shadow-xl"
      role="dialog"
      aria-label="Choose a preferred date"
    >
      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => canPrev && setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
          disabled={!canPrev}
          className="h-9 w-9 rounded-full font-bold text-night hover:bg-skywash disabled:opacity-25"
          aria-label="Previous month"
        >
          ‹
        </button>
        <div className="font-display font-bold">{monthLabel}</div>
        <button
          type="button"
          onClick={() => canNext && setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
          disabled={!canNext}
          className="h-9 w-9 rounded-full font-bold text-night hover:bg-skywash disabled:opacity-25"
          aria-label="Next month"
        >
          ›
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-dusk">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
          <div key={d} className="py-1">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          const ok = selectable(d)
          const isSel = d && selected && toIso(d) === toIso(selected)
          return (
            <button
              key={i}
              type="button"
              disabled={!ok}
              onClick={() => ok && onPick(d)}
              className={`h-9 rounded-xl text-sm font-semibold transition
                ${!d ? 'invisible' : ''}
                ${ok ? 'hover:bg-sunsoft text-night' : 'text-gray-300 cursor-not-allowed'}
                ${isSel ? 'bg-sun text-night ring-2 ring-night/20' : ''}`}
            >
              {d ? d.getDate() : ''}
            </button>
          )
        })}
      </div>
      <p className="mt-2 text-center text-[11px] text-dusk">
        Monday–Friday · Florida (Eastern) time
      </p>
    </div>
  )
}

/* ───────── the form ───────── */

export default function BookingForm() {
  const etToday = useMemo(() => stripTime(nowInET()), [])
  const minDate = useMemo(() => addDays(etToday, 1), [etToday])
  const maxDate = useMemo(() => addDays(etToday, 60), [etToday])

  const [firstName, setFirstName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [date, setDate] = useState(null)
  const [time, setTime] = useState('')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)
  const [smsConsent, setSmsConsent] = useState(false)
  const [website, setWebsite] = useState('') // honeypot — stays empty

  const [calOpen, setCalOpen] = useState(false)
  const [taken, setTaken] = useState([]) // [{d, t}]
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [done, setDone] = useState(false)

  const utm = useMemo(() => {
    const p = new URLSearchParams(window.location.search)
    return {
      utmSource: p.get('utm_source') || '',
      utmCampaign: p.get('utm_campaign') || '',
    }
  }, [])

  async function refreshSlots() {
    try {
      const res = await fetch(SLOTS_URL)
      if (!res.ok) return
      const data = await res.json()
      const list = Array.isArray(data) ? data : data.taken || data.items || []
      setTaken(list.filter((x) => x && x.d && x.t))
    } catch {
      // if slots can't load, every time stays selectable — the team confirms by phone anyway
    }
  }

  useEffect(() => {
    refreshSlots()
  }, [])

  const dayIso = date ? toIso(date) : null
  const takenForDay = useMemo(
    () => new Set(taken.filter((x) => x.d === dayIso).map((x) => x.t)),
    [taken, dayIso],
  )
  const times = slotsForDate(date)

  function validate() {
    const e = {}
    if (!firstName.trim()) e.firstName = 'Please tell us your first name.'
    const pErr = phoneError(phone)
    if (pErr) e.phone = pErr
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      e.email = 'That email doesn\u2019t look right. Please double-check it.'
    if (!date) e.date = 'Please pick a day that works for you.'
    if (!time) e.time = 'Please pick a time that works for you.'
    if (!consent) e.consent = 'We need your OK to contact you about scheduling.'
    return e
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    setSubmitError('')
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return

    setSubmitting(true)
    try {
      const res = await fetch(LEAD_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName.trim(),
          phone,
          email: email.trim(),
          preferredDate: longLabel(date),
          preferredDateIso: toIso(date),
          preferredTime: time,
          message: message.trim(),
          consent,
          smsConsent,
          website, // honeypot — must be empty
          page: PAGE_SLUG,
          utmSource: utm.utmSource,
          utmCampaign: utm.utmCampaign,
        }),
      })

      if (res.status === 409) {
        setSubmitError('That time was just booked, please choose another.')
        setTime('')
        refreshSlots()
        return
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setDone(true)
    } catch {
      setSubmitError(
        'Something went wrong on our end. Please try again, or call us at 954-343-6552. We\u2019re happy to help.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center text-night shadow-lg ring-2 ring-sun/60 sm:p-10">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sunsoft text-3xl">
          🌤️
        </div>
        <h3 className="font-display text-2xl font-bold">You did it. That first step is done.</h3>
        <p className="mx-auto mt-3 max-w-md text-dusk">
          Thank you, {firstName.trim() || 'friend'}. Our team will call you soon to confirm your
          time and answer any questions about your child, insurance, or what the first visit
          looks like. No pressure. No judgment. Just a team ready to listen.
        </p>
        <p className="mt-4 text-sm font-semibold text-night">
          Your time isn&rsquo;t final until our team calls to confirm it with you.
        </p>
      </div>
    )
  }

  const inputCls =
    'w-full rounded-2xl border-2 border-sky bg-white px-4 py-3 text-night placeholder-dusk/50 outline-none transition focus:border-sun focus:ring-2 focus:ring-sunsoft'

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-6 text-night shadow-lg sm:p-8">
      <h3 className="font-display text-2xl font-bold">Let&rsquo;s find a time to talk</h3>
      <p className="mt-1 text-sm text-dusk">
        Tell us a little, and we&rsquo;ll call you. You don&rsquo;t need to know what to say or have
        all the answers.
      </p>

      <div className="mt-5 grid gap-4">
        <div>
          <label htmlFor="firstName" className="mb-1 block text-sm font-bold">
            Your first name
          </label>
          <input
            id="firstName"
            type="text"
            autoComplete="given-name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="e.g., Maria"
            className={inputCls}
          />
          {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-bold">
            Phone number
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            placeholder="(954) 555-1234"
            className={inputCls}
          />
          {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-bold">
            Email <span className="font-normal text-dusk">(optional)</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputCls}
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

        <div className="relative">
          <label className="mb-1 block text-sm font-bold">Preferred day</label>
          <button
            type="button"
            onClick={() => setCalOpen((o) => !o)}
            className={`${inputCls} text-left ${date ? '' : 'text-dusk/50'}`}
            aria-haspopup="dialog"
            aria-expanded={calOpen}
          >
            {date ? longLabel(date) : 'Tap to pick a day 📅'}
          </button>
          {calOpen && (
            <CalendarPopup
              minDate={minDate}
              maxDate={maxDate}
              selected={date}
              onPick={(d) => {
                setDate(d)
                setTime('')
                setCalOpen(false)
              }}
              onClose={() => setCalOpen(false)}
            />
          )}
          {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date}</p>}
        </div>

        {date && (
          <div>
            <label className="mb-1 block text-sm font-bold">
              Preferred time <span className="font-normal text-dusk">(Florida / Eastern time)</span>
            </label>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {times.map((t) => {
                const isTaken = takenForDay.has(t)
                const isSel = time === t
                return (
                  <button
                    key={t}
                    type="button"
                    disabled={isTaken}
                    onClick={() => setTime(t)}
                    className={`rounded-xl border-2 px-2 py-2 text-sm font-semibold transition
                      ${isTaken
                        ? 'cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400 line-through'
                        : isSel
                          ? 'border-sun bg-sun text-night'
                          : 'border-sky bg-white text-night hover:border-sun hover:bg-sunsoft'}`}
                  >
                    {t}
                  </button>
                )
              })}
            </div>
            {errors.time && <p className="mt-1 text-sm text-red-600">{errors.time}</p>}
          </div>
        )}

        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-bold">
            Anything you&rsquo;d like us to know? <span className="font-normal text-dusk">(optional)</span>
          </label>
          <textarea
            id="message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your child's age, what you've been noticing, questions about insurance. Anything at all."
            className={inputCls}
          />
        </div>

        {/* honeypot — hidden from people, catches bots */}
        <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 accent-[#f6c453]"
          />
          <span>
            I agree that Reclamation Center may contact me by phone or email about scheduling an
            appointment. <span className="text-red-500">*</span>
          </span>
        </label>
        {errors.consent && <p className="-mt-2 text-sm text-red-600">{errors.consent}</p>}

        <label className="flex items-start gap-3 text-sm text-dusk">
          <input
            type="checkbox"
            checked={smsConsent}
            onChange={(e) => setSmsConsent(e.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 accent-[#f6c453]"
          />
          <span>
            I authorize Reclamation Center to send me text messages about my appointment and care.
            Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out or HELP
            for help. Consent to receive texts is not a condition of receiving care.{' '}
            <a
              href="https://www.reclamationcntr.com/privacy-policy"
              className="underline"
              target="_blank"
              rel="noreferrer"
            >
              Privacy Policy
            </a>
          </span>
        </label>

        {submitError && (
          <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="mt-1 w-full rounded-full bg-sun px-6 py-4 font-display text-lg font-bold text-night shadow-md transition hover:brightness-105 hover:shadow-lg disabled:opacity-60"
        >
          {submitting ? 'Sending…' : 'Help Your Child Reclaim Their Calm'}
        </button>
        <p className="text-center text-xs text-dusk">
          Your time isn&rsquo;t final until our team calls to confirm it with you.
        </p>
      </div>
    </form>
  )
}
