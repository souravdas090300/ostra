import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ostra — Guest communication & booking calendar for rental hosts",
  description:
    "Ostra answers guest messages on WhatsApp with AI, syncs your booking calendars, and automates quotes, follow-ups and check-in details — so you can run more properties with less effort.",
};

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.76 9.76 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
      </svg>
    ),
    title: "AI guest assistant",
    body: "Answers guests on WhatsApp in their own language, around the clock. It knows your apartment details, quotes prices, and knows when to hand off to you.",
    span: "md:col-span-2",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
      </svg>
    ),
    title: "Unified calendar",
    body: "Import iCal feeds from Airbnb, Booking.com and Vrbo. Every booking lands in one calendar — no double bookings.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
      </svg>
    ),
    title: "One inbox for every guest",
    body: "All WhatsApp conversations in a single inbox, linked to the right booking. Reply manually or let the assistant handle it.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
      </svg>
    ),
    title: "Automatic quotes & follow-ups",
    body: "Instant price quotes with VAT and local eco-contribution handled correctly. The assistant follows up on unanswered enquiries for you.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" />
      </svg>
    ),
    title: "Multi-property",
    body: "One dashboard for every apartment you manage. Per-property settings, languages and notification preferences.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
      </svg>
    ),
    title: "Usage & cost control",
    body: "Track AI spend per property with monthly budgets. Know exactly what each automated conversation costs.",
  },
];

const steps = [
  {
    n: "01",
    title: "Connect your calendars",
    body: "Paste your iCal export links. Ostra keeps every apartment's availability up to date automatically.",
  },
  {
    n: "02",
    title: "Connect WhatsApp",
    body: "Link your business WhatsApp number. Guest messages start flowing into your unified inbox.",
  },
  {
    n: "03",
    title: "Let the assistant work",
    body: "The AI answers routine questions, quotes prices and follows up on leads — you step in only when it matters.",
  },
];

const faqs = [
  {
    q: "Do my guests need to install anything?",
    a: "No. Guests just message your WhatsApp number as usual. Ostra handles the conversation in the background — on the channel they already use.",
  },
  {
    q: "Will the AI say something wrong to a guest?",
    a: "The assistant only answers from information you provide about each property, quotes prices from your live calendar, and escalates anything uncertain, urgent or emotional to you immediately.",
  },
  {
    q: "Does it work with Airbnb and Booking.com?",
    a: "Yes — via iCal calendar sync, which every major channel supports. Import feeds for availability, and export feeds so channels see Ostra bookings too.",
  },
  {
    q: "What about VAT and local taxes?",
    a: "Ostra handles VAT modes (included, added, or off) and local eco-contributions per property, so quotes always match what you actually charge.",
  },
];

function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" aria-hidden>
      <defs>
        <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBBF24" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <path
        d="M16 3c4.5 0 8 3.5 8 8 0 6-8 18-8 18S8 17 8 11c0-4.5 3.5-8 8-8Z"
        fill="url(#logoGrad)"
      />
      <circle cx="16" cy="11" r="3" fill="#0B1020" />
    </svg>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B1020] text-slate-200 antialiased selection:bg-amber-400/30">
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="absolute top-1/3 -left-40 h-[28rem] w-[28rem] rounded-full bg-teal-500/10 blur-[100px]" />
        <div className="absolute bottom-0 -right-40 h-[28rem] w-[28rem] rounded-full bg-amber-500/10 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.25) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)",
          }}
        />
      </div>

      {/* nav */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0B1020]/70 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo />
            <span className="text-lg font-semibold tracking-tight text-white">Ostra</span>
          </Link>
          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#how" className="transition hover:text-white">How it works</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-white"
            >
              Sign in
            </Link>
            <Link
              href="/login"
              className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300"
            >
              Get started
            </Link>
          </div>
        </nav>
      </header>

      {/* hero */}
      <section className="relative mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-3.5 py-1.5 text-xs font-medium text-amber-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
              </span>
              Now with AI guest replies
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Run your rentals from{" "}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                WhatsApp
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-400">
              Ostra answers guest messages with AI, syncs every booking calendar,
              and automates quotes and follow-ups — so you can manage more
              properties without living in your inbox.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/login"
                className="rounded-xl bg-amber-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-amber-400/20 transition hover:bg-amber-300 hover:shadow-amber-300/30"
              >
                Start free
              </Link>
              <a
                href="#how"
                className="rounded-xl border border-white/10 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/5"
              >
                See how it works
              </a>
            </div>
            <dl className="mt-12 flex gap-10">
              {[
                ["24/7", "guest replies"],
                ["Multi", "property ready"],
                ["iCal", "sync built in"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="text-2xl font-bold text-white">{v}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-slate-500">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* hero visual: chat mock */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-transparent to-amber-400/20 blur-2xl" />
            <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400/20 text-sm font-bold text-emerald-300">
                  G
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Guest — Marina Apt</p>
                  <p className="text-xs text-emerald-400">● online · WhatsApp</p>
                </div>
                <span className="ml-auto rounded-full bg-indigo-400/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-indigo-300">
                  AI assistant
                </span>
              </div>
              <div className="space-y-3 py-5 text-sm">
                <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white/10 px-4 py-2.5 text-slate-200">
                  Hi! Is the apartment available next weekend? And is parking included?
                </div>
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-emerald-400/90 px-4 py-2.5 text-slate-950">
                  Hi! Yes — Friday to Sunday is free. Parking is included in the
                  price. Total with taxes: €420. Shall I hold those dates for you?
                </div>
                <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white/10 px-4 py-2.5 text-slate-200">
                  Perfect, yes please!
                </div>
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-emerald-400/90 px-4 py-2.5 text-slate-950">
                  Done — dates held. I&apos;ll send check-in details 24h before
                  arrival. Safe travels! ✈️
                </div>
              </div>
              <div className="flex items-center gap-2 border-t border-white/5 pt-4">
                <div className="h-2 flex-1 rounded-full bg-white/10" />
                <div className="h-2 w-2/3 rounded-full bg-amber-400/60" />
                <span className="ml-2 text-[10px] font-medium uppercase tracking-wide text-slate-500">
                  replied in 4s · €0.002 AI cost
                </span>
              </div>
            </div>
            {/* floating cards */}
            <div className="absolute -left-6 top-8 hidden rounded-xl border border-white/10 bg-[#131a30] px-4 py-3 shadow-xl sm:block">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">This week</p>
              <p className="mt-1 text-lg font-bold text-white">12 enquiries</p>
              <p className="text-xs text-emerald-400">8 auto-quoted · 3 booked</p>
            </div>
            <div className="absolute -right-4 bottom-10 hidden rounded-xl border border-white/10 bg-[#131a30] px-4 py-3 shadow-xl sm:block">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Calendar sync</p>
              <p className="mt-1 text-sm font-semibold text-white">3 channels connected</p>
              <p className="text-xs text-slate-400">Airbnb · Booking.com · Vrbo</p>
            </div>
          </div>
        </div>
      </section>

      {/* capability strip */}
      <section className="border-y border-white/5 bg-white/[0.02]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-4 px-6 py-8 text-sm font-medium text-slate-400">
          {["AI guest replies", "Unified inbox", "iCal sync", "Instant quotes", "Automated follow-ups", "Multi-language", "Cost budgets", "Lead pipeline"].map((c) => (
            <span key={c} className="flex items-center gap-2">
              <svg viewBox="0 0 20 20" className="h-4 w-4 text-amber-400" fill="currentColor"><path d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.7-9.3a1 1 0 0 0-1.4-1.4L9 10.6 7.7 9.3a1 1 0 0 0-1.4 1.4l2 2a1 1 0 0 0 1.4 0l4-4Z" /></svg>
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* features */}
      <section id="features" className="relative mx-auto max-w-6xl scroll-mt-20 px-6 py-24 md:py-32">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">Everything you need</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            One tool replaces your messaging chaos
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Guest communication, calendars, quoting and follow-up — designed
            together, not duct-taped.
          </p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className={`group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-amber-400/30 hover:bg-white/[0.05] ${f.span ?? ""}`}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300 transition group-hover:bg-amber-400/20">
                {f.icon}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-400">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* how it works */}
      <section id="how" className="relative scroll-mt-20 border-y border-white/5 bg-white/[0.02]">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">How it works</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Up and running in an afternoon
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="relative">
                <p className="bg-gradient-to-br from-amber-300 to-amber-600 bg-clip-text text-5xl font-black text-transparent">
                  {s.n}
                </p>
                <h3 className="mt-4 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-400">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp spotlight */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 via-transparent to-indigo-500/10 p-10 md:p-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Meet guests where they are</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Your guests live on WhatsApp. Now so does your business.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-300">
                No app to download, no portal to log into. Guests message like
                they always have — Ostra replies instantly, quotes accurately,
                and only wakes you when a human is needed.
              </p>
              <ul className="mt-6 space-y-3 text-slate-300">
                {[
                  "Replies in the guest's language — English, Spanish, French, Arabic and more",
                  "Escalates emergencies and complaints straight to you",
                  "Sends check-in details, house rules and review requests automatically",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg viewBox="0 0 20 20" className="mt-1 h-4 w-4 shrink-0 text-emerald-400" fill="currentColor">
                      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.58l7.3-7.3a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-6 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Sample automated flow</p>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between rounded-lg bg-white/5 px-4 py-3">
                  <span className="text-slate-300">Guest asks about dates</span>
                  <span className="font-medium text-emerald-300">AI quotes in 4s</span>
                </div>
                <div className="flex justify-between rounded-lg bg-white/5 px-4 py-3">
                  <span className="text-slate-300">Guest confirms booking</span>
                  <span className="font-medium text-emerald-300">Dates held + follow-up sent</span>
                </div>
                <div className="flex justify-between rounded-lg bg-white/5 px-4 py-3">
                  <span className="text-slate-300">24h before check-in</span>
                  <span className="font-medium text-emerald-300">Details sent automatically</span>
                </div>
                <div className="flex justify-between rounded-lg bg-white/5 px-4 py-3">
                  <span className="text-slate-300">After checkout</span>
                  <span className="font-medium text-emerald-300">Review request sent</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-6 pb-24 md:pb-32">
        <h2 className="text-center text-3xl font-bold tracking-tight text-white">Frequently asked questions</h2>
        <div className="mt-10 divide-y divide-white/5 rounded-2xl border border-white/10 bg-white/[0.03]">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-base font-medium text-white [&::-webkit-details-marker]:hidden">
                {f.q}
                <svg viewBox="0 0 20 20" className="h-5 w-5 text-slate-400 transition group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m6 8 4 4 4-4" />
                </svg>
              </summary>
              <p className="mt-3 leading-relaxed text-slate-400">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* final CTA */}
      <section className="px-6 pb-24 md:pb-32">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-amber-500 px-8 py-16 text-center md:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.15),transparent_50%)]" />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Your next guest is already messaging you.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100">
              Let Ostra answer while you sleep. Set up in minutes — no credit
              card required to start.
            </p>
            <Link
              href="/login"
              className="mt-8 inline-block rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-slate-950 shadow-xl transition hover:bg-slate-100"
            >
              Get started with Ostra
            </Link>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="font-semibold text-slate-300">Ostra</span>
            <span className="ml-2">© {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/login" className="transition hover:text-slate-300">Sign in</Link>
            <Link href="/privacy" className="transition hover:text-slate-300">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
