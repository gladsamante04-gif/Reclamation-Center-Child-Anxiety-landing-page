import { useEffect, useState } from 'react'
import BookingForm from './components/BookingForm.jsx'
import SmartImage from './components/SmartImage.jsx'

const PHONE_DISPLAY = '954-343-6552'
const PHONE_HREF = 'tel:+19543436552'
const EMAIL = 'Info@reclamationcntr.com'
const CTA_TEXT = 'Help Your Child Reclaim Their Calm'

/*
 * TESTIMONIALS — leave empty until Patricia provides real ones.
 * NEVER invent testimonials. When real quotes arrive, add them like:
 *   { quote: '…', name: 'First name L.' }
 */
const TESTIMONIALS = []

/* ───────── small decorative pieces ───────── */

function Cloud({ className = '' }) {
  return (
    <svg viewBox="0 0 120 60" fill="currentColor" className={className} aria-hidden="true">
      <path d="M30 50a18 18 0 0 1 2-35 24 24 0 0 1 45-5 16 16 0 0 1 22 14 14 14 0 0 1-4 26H30z" />
    </svg>
  )
}

function Sun({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="22" fill="#f6c453" />
      <g stroke="#f6c453" strokeWidth="5" strokeLinecap="round">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <line
            key={a}
            x1={50 + 32 * Math.cos((a * Math.PI) / 180)}
            y1={50 + 32 * Math.sin((a * Math.PI) / 180)}
            x2={50 + 42 * Math.cos((a * Math.PI) / 180)}
            y2={50 + 42 * Math.sin((a * Math.PI) / 180)}
          />
        ))}
      </g>
    </svg>
  )
}

function WaveDivider({ from = 'fill-skywash', flip = false }) {
  return (
    <svg
      viewBox="0 0 1440 70"
      preserveAspectRatio="none"
      className={`block h-12 w-full sm:h-16 ${from} ${flip ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <path d="M0,40 C240,80 480,0 720,30 C960,60 1200,10 1440,40 L1440,70 L0,70 Z" />
    </svg>
  )
}

function CtaButton({ className = '' }) {
  return (
    <a
      href="#get-started"
      className={`inline-block rounded-full bg-sun px-8 py-4 font-display text-lg font-bold text-night shadow-md transition hover:-translate-y-0.5 hover:shadow-lg ${className}`}
    >
      {CTA_TEXT}
    </a>
  )
}

/* ───────── header ───────── */

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <div className="flex items-center gap-2">
          <SmartImage
            src="./images/rc-logo.png"
            alt="Reclamation Center logo"
            eager
            className="h-11 w-11 object-contain"
            fallback={
              <div
                className="flex h-11 w-11 items-center justify-center rounded-full bg-meadowwash text-xl"
                aria-hidden="true"
              >
                🌱
              </div>
            }
          />
          <div className="leading-tight">
            <div className="font-display text-lg font-bold">Reclamation Center</div>
            <div className="text-[11px] font-semibold tracking-wide text-dusk">
              Reclaiming your life.
            </div>
          </div>
        </div>
        <a
          href={PHONE_HREF}
          className="rounded-full border-2 border-night/15 bg-white/80 px-4 py-2 text-sm font-bold text-night backdrop-blur transition hover:bg-white"
        >
          📞 <span className="hidden sm:inline">Call us · </span>
          {PHONE_DISPLAY}
        </a>
      </div>
    </header>
  )
}

/* ───────── hero ───────── */

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky via-skywash to-cloud pt-28 sm:pt-32">
      <Sun className="absolute right-6 top-20 h-20 w-20 animate-floaty-slow opacity-90 sm:right-16 sm:h-28 sm:w-28" />
      <Cloud className="absolute left-4 top-24 h-10 w-24 animate-floaty text-white/90" />
      <Cloud className="absolute left-1/3 top-44 hidden h-8 w-20 animate-floaty-slow text-white/70 md:block" />
      <Cloud className="absolute right-1/4 top-14 hidden h-9 w-24 animate-floaty text-white/80 lg:block" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-6 sm:pb-24 md:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            When Anxiety Stops Your Child From{' '}
            <span className="wavy-underline">Enjoying Everyday Life</span>.
          </h1>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              '\u201cI don\u2019t want to go to school.\u201d',
              '\u201cPlease don\u2019t leave me.\u201d',
              '\u201cWhat if something bad happens?\u201d',
            ].map((q) => (
              <span
                key={q}
                className="rounded-full rounded-bl-sm bg-white/80 px-4 py-2 text-sm font-semibold italic text-night shadow-sm ring-1 ring-sky"
              >
                {q}
              </span>
            ))}
          </div>
          <p className="mt-5 max-w-xl text-lg text-dusk">
            Watching your child struggle with anxiety can be heartbreaking. We help children
            manage their worries, build confidence, and enjoy being kids again.
          </p>
          <div className="mt-7">
            <CtaButton />
          </div>
          <p className="mt-4 text-sm font-semibold text-dusk">
            All insurance is accepted. We&rsquo;ll verify yours for you. Fort Lauderdale · Hollywood ·
            Boynton Beach
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-3 rounded-[2.5rem] bg-sunsoft/70 rotate-2" aria-hidden="true" />
          <SmartImage
            src="./images/hero-child-worries.jpg"
            alt="A young child with eyes closed and hands pressed to his temples, a tangle of scribbled worries swirling above his head"
            eager
            className="relative aspect-square w-full rounded-[2.5rem] object-cover shadow-xl"
          />
        </div>
      </div>
    </section>
  )
}

/* ───────── "is this you?" ───────── */

const SEE_YOU = [
  {
    emoji: '🌙',
    title: 'Bedtime Feels Like a Battle',
    text: 'Night after night it\u2019s “one more hug” and “please don\u2019t leave.”',
    pos: { x: 39, y: 16 },
  },
  {
    emoji: '🎒',
    title: 'Tummy Aches Before School',
    text: 'Stomachaches on school mornings that no doctor can quite explain.',
    pos: { x: 61, y: 16 },
  },
  {
    emoji: '🌧️',
    title: 'Big Tears Over Small Changes',
    text: 'A substitute teacher or a new plan can bring very big feelings.',
    pos: { x: 20, y: 36 },
  },
  {
    emoji: '🤫',
    title: 'Your Chatty Kid Went Quiet',
    text: 'And you can\u2019t quite reach what\u2019s wrong.',
    pos: { x: 80, y: 36 },
  },
  {
    emoji: '📱',
    title: 'You Keep Googling “Is This Normal?”',
    text: 'More times than you can count.',
    pos: { x: 9, y: 63 },
  },
  {
    emoji: '💛',
    title: 'You Wonder If It\u2019s Your Fault',
    text: 'Some nights you lie awake wondering. (It isn\u2019t.)',
    pos: { x: 91, y: 63 },
  },
]

function IsThisYou() {
  return (
    <section className="bg-skywash">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <h2 className="text-center font-display text-3xl font-extrabold sm:text-4xl">
          You Know Your Child. And Lately, Something Feels Heavy.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-dusk">
          If any of this sounds like your house lately, you&rsquo;re in the right place, and
          you&rsquo;re far from the only family living it.
        </p>

        {/* desktop: thought-clouds fanned above, bubble-dot trails drifting down to the girl */}
        <div className="relative mx-auto mt-10 hidden h-[700px] w-full max-w-6xl lg:block">
          {SEE_YOU.map((b, i) =>
            [0.3, 0.48, 0.66].map((t, j) => {
              const x = b.pos.x + (50 - b.pos.x) * t
              const y = b.pos.y + (80 - b.pos.y) * t
              const size = 16 - j * 5
              return (
                <div
                  key={`${i}-${j}`}
                  aria-hidden="true"
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-sm ring-1 ring-sky/60"
                  style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
                />
              )
            }),
          )}

          {SEE_YOU.map((b, i) => (
            <div
              key={i}
              className={`thought-cloud absolute flex h-44 w-60 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center px-7 text-center xl:h-48 xl:w-64 ${
                ['bg-white', 'bg-sunsoft', 'bg-meadowwash', 'bg-sky/60', 'bg-blush', 'bg-white'][i]
              }`}
              style={{ left: `${b.pos.x}%`, top: `${b.pos.y}%` }}
            >
              <span className="text-xl" aria-hidden="true">{b.emoji}</span>
              <h3 className="mt-1 font-display text-[15px] font-bold leading-snug">{b.title}</h3>
              <p className="mt-1 text-[13px] leading-snug text-dusk">{b.text}</p>
            </div>
          ))}

          <div
            className="absolute h-60 w-60 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full shadow-xl ring-4 ring-sunsoft xl:h-64 xl:w-64"
            style={{ left: '50%', top: '80%' }}
          >
            <SmartImage
              src="./images/worried-thoughts.jpg"
              alt="A young girl resting her chin on her arms, gazing up at her worries"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* mobile & tablet: girl centered, then the same worries as soft cards */}
        <div className="mt-8 lg:hidden">
          <div className="mx-auto h-48 w-48 overflow-hidden rounded-full shadow-lg ring-4 ring-sunsoft sm:h-56 sm:w-56">
            <SmartImage
              src="./images/worried-thoughts.jpg"
              alt="A young girl resting her chin on her arms, gazing up at her worries"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-10 grid gap-x-4 gap-y-10 sm:grid-cols-2">
            {SEE_YOU.map((b, i) => (
              <div key={i} className={`thought-cloud relative p-5 pt-4 text-center ${['bg-white', 'bg-sunsoft', 'bg-meadowwash', 'bg-sky/60', 'bg-blush', 'bg-white'][i]}`}>
                <span className="text-xl" aria-hidden="true">{b.emoji}</span>
                <h3 className="mt-1 font-display font-bold">{b.title}</h3>
                <p className="mt-1 text-sm text-dusk">{b.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-3xl rounded-3xl bg-meadowwash p-6 ring-1 ring-meadow/30">
          <p className="text-lg">
            Worry can feel heavy on small shoulders, and watching it is heavy on yours. Here&rsquo;s
            the hopeful part: <strong>children respond beautifully to the right support.</strong>{' '}
            With someone safe to talk to and a few tools that fit their age, big feelings get
            smaller, and your kid gets room to be a kid again.
          </p>
          <p className="mt-3 text-xs text-dusk">For general education only, not a diagnosis.</p>
        </div>
      </div>
    </section>
  )
}

/* ───────── services ───────── */

const SERVICES = [
  {
    img: './images/therapy-child.jpg',
    alt: 'A counselor and a child talking and playing together in a bright, friendly room',
    title: 'A Safe Space for Small Voices',
    body:
      'Talk therapy that meets your child where they are, through conversation, play, and activities that fit their age. No scary rooms, no pressure to perform. Just a caring person who knows how to help kids put big feelings into words.',
  },
  {
    img: './images/evaluation-family.jpg',
    alt: 'A warm provider speaking with a parent and child together',
    title: 'Answers Instead of Guessing',
    body:
      'A gentle, thorough psychiatric evaluation that helps you understand what\u2019s really going on, explained to you in plain language, with you in the room every step of the way.',
  },
  {
    img: './images/medication-support.jpg',
    alt: 'A doctor at her desk talking warmly with a mother and her daughter',
    title: 'Careful, Thoughtful Medication Support',
    body:
      'If medication ever becomes part of the conversation, it happens slowly, carefully, and only when it truly helps, with close follow-up and every one of your questions welcome.',
  },
]

/* Carrier logos: drop PNGs named logo-1.png … logo-8.png into public/images/insurers/
   Each slot appears only when its file exists, so missing ones stay invisible. */
function InsurerLogo({ n }) {
  const [ok, setOk] = useState(true)
  if (!ok) return null
  return (
    <span className="flex h-14 items-center rounded-2xl bg-white px-5 shadow-sm ring-1 ring-sky/50">
      <img
        src={`./images/insurers/logo-${n}.png`}
        alt={`Accepted insurance plan ${n}`}
        loading="lazy"
        onError={() => setOk(false)}
        className="h-8 w-auto"
      />
    </span>
  )
}

function InsuranceBand() {
  return (
    <div className="relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sunsoft via-cloud to-skywash px-6 py-10 text-center shadow-md ring-1 ring-sun/40 sm:px-12">
      <Sun className="absolute -left-6 -top-6 h-24 w-24 opacity-60" />
      <Cloud className="absolute right-6 top-4 h-8 w-20 text-white/80" />
      <Cloud className="absolute bottom-4 left-10 h-6 w-16 text-white/70" />
      <p className="relative font-display text-sm font-bold uppercase tracking-widest text-dusk">
        One less thing to worry about
      </p>
      <h3 className="relative mt-2 font-display text-3xl font-extrabold sm:text-4xl">
        All Insurance Is <span className="wavy-underline">Accepted</span>
      </h3>
      <p className="relative mx-auto mt-3 max-w-xl text-lg text-dusk">
        Whatever plan your family has, bring it. We verify your coverage for you when you reach
        out, so there are no surprises.
      </p>
      <div className="relative mx-auto mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-semibold text-night">
        <span className="flex items-center gap-2">
          <span aria-hidden="true">✅</span> Every plan welcome
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true">🤝</span> Verified for you when you reach out
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true">📞</span> Questions? Call {PHONE_DISPLAY}
        </span>
      </div>
      <div className="relative mt-7 flex flex-wrap items-center justify-center gap-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <InsurerLogo key={n} n={n} />
        ))}
      </div>
    </div>
  )
}

function Services() {
  return (
    <section className="bg-cloud">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <h2 className="text-center font-display text-3xl font-extrabold sm:text-4xl">
          Care That Feels Like Care, for Your Child <span className="text-meadow">and</span> for You
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-dusk">
          Everything under one roof, so you&rsquo;re never bounced between offices while your child
          waits.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.title} className="overflow-hidden rounded-[2rem] bg-white shadow-md ring-1 ring-sky/50">
              <SmartImage src={s.img} alt={s.alt} className="aspect-[4/3] w-full object-cover" />
              <div className="p-6">
                <h3 className="font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-dusk">{s.body}</p>
              </div>
            </div>
          ))}
        </div>

        <InsuranceBand />
      </div>
    </section>
  )
}

/* ───────── three steps ───────── */

const STEPS = [
  {
    n: '1',
    title: 'Reach out',
    body: 'Fill out the short form below or call us. It takes about two minutes, and you don\u2019t need to know what to say.',
    img: './images/step-reach-out.jpg',
    alt: 'A mother making a phone call while her daughter rests against her, holding a teddy bear',
  },
  {
    n: '2',
    title: 'We listen',
    body: 'Our team calls you back, hears your story, verifies your insurance for you, and answers every question, big or small.',
    img: './images/step-we-listen.jpg',
    alt: 'A warm counselor talking with a mother and her smiling daughter, who holds a teddy bear',
  },
  {
    n: '3',
    title: 'Your child meets someone who gets it',
    body: 'A first visit at your child\u2019s pace, in a space built to feel friendly, not clinical.',
    img: './images/step-first-visit.jpg',
    alt: 'A boy sharing a happy high-five with his therapist at his first visit',
  },
]

function Steps() {
  return (
    <section className="bg-skywash">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <h2 className="text-center font-display text-3xl font-extrabold sm:text-4xl">
          Getting Help Is Simpler Than It Feels
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="overflow-hidden rounded-3xl bg-white text-center shadow-sm ring-1 ring-sky/60">
              <div className="relative">
                <SmartImage src={s.img} alt={s.alt} className="aspect-[4/3] w-full object-cover" />
                <div className="absolute -bottom-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-sun font-display text-2xl font-extrabold text-night ring-4 ring-white">
                  {s.n}
                </div>
              </div>
              <div className="px-7 pb-7 pt-10">
                <h3 className="font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-dusk">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <p className="mb-5 text-lg font-semibold">
            No pressure. No judgment. Just a team ready to listen.
          </p>
          <CtaButton />
        </div>
      </div>
    </section>
  )
}

/* ───────── testimonials (renders only when real ones are added) ───────── */

function Testimonials() {
  if (TESTIMONIALS.length === 0) return null
  return (
    <section className="bg-cloud">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <h2 className="text-center font-display text-3xl font-extrabold sm:text-4xl">
          Families Who Found Their Way Back
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <figure key={i} className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-sky/50">
              <blockquote className="text-lg">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-3 font-bold text-dusk">{t.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── inclusive welcome + closing CTA (home page) ───────── */

function ClosingCta() {
  return (
    <section className="relative bg-gradient-to-b from-cloud via-skywash to-sky">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:py-20">
        <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
          You&rsquo;ve Been Carrying This Worry for Both of You. You Don&rsquo;t Have to Carry It
          Alone.
        </h2>
        <p className="mt-4 text-lg text-dusk">
          Every child and every family is welcome here: all backgrounds, all family shapes, all
          kinds of kids. Reaching out doesn&rsquo;t commit you to anything. It just opens a door.
        </p>
        <ul className="mx-auto mt-6 flex flex-col items-center gap-3 text-night sm:flex-row sm:justify-center sm:gap-8">
          <li className="flex items-center gap-2">
            <span aria-hidden="true">☀️</span> All insurance is accepted
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true">🏡</span> Three South Florida locations
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true">🤝</span> Everything under one roof
          </li>
        </ul>
        <div className="mt-8">
          <CtaButton />
        </div>
        <p className="mt-6 text-dusk">
          Prefer to talk right now? Call{' '}
          <a href={PHONE_HREF} className="font-bold underline">
            {PHONE_DISPLAY}
          </a>{' '}
          (Mon–Thu 9am–7pm, Fri 9am–5pm Eastern).
        </p>
      </div>
    </section>
  )
}

/* ───────── dedicated booking page (opens from every CTA) ───────── */

function GetStartedPage() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-night px-5 py-10 text-skywash">
      <Cloud className="absolute right-8 top-8 h-10 w-24 text-white/10" />
      <Cloud className="absolute bottom-16 left-6 h-12 w-28 text-white/10" />
      <div className="relative mx-auto max-w-6xl">
        <a href="#" className="text-sm font-bold text-sky transition hover:text-white">
          ← Back
        </a>
        <div className="mt-8 grid items-start gap-12 md:grid-cols-2">
          <div>
            <h1 className="font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              Taking the first step can simply mean having a conversation.
            </h1>
            <p className="mt-5 text-lg text-sky">
              Fill out this short form and choose a date and time that work for you. There&rsquo;s
              no pressure and no need to have everything figured out.
            </p>
            <ul className="mt-9 space-y-6">
              {[
                ['Pick a date and time', 'It only takes a minute.'],
                ['We\u2019ll call to confirm', 'And answer every question about your child\u2019s care.'],
                ['Your child begins care', 'With people who know how to help kids feel safe.'],
              ].map(([t, d], i) => (
                <li key={t} className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sun font-display text-lg font-extrabold text-night">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-display text-lg font-bold text-white">{t}</span>
                    <span className="text-sky">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-skywash">
              Prefer to talk now? Call{' '}
              <a href={PHONE_HREF} className="font-bold text-white underline">
                {PHONE_DISPLAY}
              </a>
              <br />
              All insurance is accepted.
              <br />
              Mon–Thu 9am–7pm · Fri 9am–5pm (Eastern)
            </p>
          </div>
          <BookingForm />
        </div>
      </div>
    </section>
  )
}

/* ───────── footer ───────── */

const LOCATIONS = [
  { city: 'Fort Lauderdale', addr: '2900 W. Cypress Creek Rd., FL 33309' },
  { city: 'Boynton Beach', addr: '2828 S. Seacrest Blvd. Ste 204, FL 33435' },
  { city: 'Hollywood', addr: '6960 Taft St., FL 33024' },
]

function Footer() {
  return (
    <footer className="bg-night text-skywash">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="font-display text-xl font-bold text-white">Reclamation Center</div>
            <p className="mt-1 text-sm opacity-80">
              Part of Reclamation Health Group · Reclaiming your life.
            </p>
            <p className="mt-4 text-sm">
              <a href={PHONE_HREF} className="font-bold underline">
                {PHONE_DISPLAY}
              </a>
              <br />
              <a href={`mailto:${EMAIL}`} className="underline">
                {EMAIL}
              </a>
              <br />
              Mon–Thu 9am–7pm · Fri 9am–5pm (Eastern)
            </p>
          </div>
          <div>
            <div className="font-bold text-white">Our locations</div>
            <ul className="mt-3 space-y-3 text-sm">
              {LOCATIONS.map((l) => (
                <li key={l.city}>
                  <span className="font-semibold">{l.city}</span>
                  <br />
                  <span className="opacity-80">{l.addr}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-sm">
            <div className="font-bold text-white">Good to know</div>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="https://www.reclamationcntr.com/privacy-policy" className="underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="https://www.reclamationcntr.com/accessibility-statement"
                  className="underline"
                >
                  Accessibility Statement
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs opacity-80">For general education only, not a diagnosis.</p>
          </div>
        </div>

        <div className="mt-10 rounded-2xl bg-white/10 px-5 py-4 text-center text-sm font-semibold">
          If you are in crisis or thinking about harming yourself, call or text 988 or call 911.
        </div>
        <p className="mt-6 text-center text-xs opacity-60">
          © {new Date().getFullYear()} Reclamation Center. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

/* ───────── sticky mobile CTA bar ───────── */

function StickyCta() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    function onScroll() {
      setShow(window.scrollY > 450)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-sky bg-white/95 p-3 backdrop-blur transition-transform duration-300 md:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <a
        href={PHONE_HREF}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-sky text-xl"
        aria-label={`Call ${PHONE_DISPLAY}`}
      >
        📞
      </a>
      <a
        href="#get-started"
        className="flex-1 rounded-full bg-sun px-4 py-3 text-center font-display font-bold text-night shadow"
      >
        {CTA_TEXT}
      </a>
    </div>
  )
}

/* ───────── page ───────── */

export default function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const onHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const onBookingPage = hash === '#get-started'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [onBookingPage])

  if (onBookingPage) {
    return (
      <div className="relative">
        <GetStartedPage />
        <Footer />
      </div>
    )
  }

  return (
    <div className="relative">
      <Header />
      <Hero />
      <WaveDivider from="fill-skywash" />
      <IsThisYou />
      <WaveDivider from="fill-skywash" flip />
      <Services />
      <WaveDivider from="fill-skywash" />
      <Steps />
      <WaveDivider from="fill-skywash" flip />
      <Testimonials />
      <ClosingCta />
      <Footer />
      <StickyCta />
    </div>
  )
}
