'use client';

import { FormEvent, useEffect, useState } from 'react';

const checkoutUrl = process.env.NEXT_PUBLIC_FREEMIUS_CHECKOUT_URL;

function Icon({ name, size = 18 }: { name: 'arrow' | 'check' | 'lock' | 'spark' | 'play' | 'terminal' | 'shield' | 'external'; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    arrow: <><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    lock: <><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
    spark: <><path d="m12 3-1.5 6.5L4 12l6.5 2.5L12 21l1.5-6.5L20 12l-6.5-2.5L12 3Z"/><path d="m19 3-.5 2.5L16 6l2.5.5L19 9l.5-2.5L22 6l-2.5-.5L19 3Z"/></>,
    play: <path d="m8 5 11 7-11 7V5Z"/>,
    terminal: <><path d="m4 5 6 7-6 7"/><path d="M12 19h8"/></>,
    shield: <path d="M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z"/>,
    external: <><path d="M14 4h6v6"/><path d="m20 4-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function track(event: string) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(`loop_event_${event}`, new Date().toISOString());
  }
}

export default function Home() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);
  const [activation, setActivation] = useState('');
  const [activationEmail, setActivationEmail] = useState('');
  const [activationName, setActivationName] = useState('');
  const [activationStatus, setActivationStatus] = useState('');

  useEffect(() => { track('page_view'); }, []);

  function joinWaitlist(event: FormEvent) {
    event.preventDefault();
    if (!email) return;
    track('waitlist_submit');
    setJoined(true);
  }

  async function activate(event: FormEvent) {
    event.preventDefault();
    track('activation_attempt');
    setActivationStatus('Checking your Freemius license…');
    const response = await fetch('/api/freemius/activate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ licenseKey: activation, email: activationEmail, name: activationName }) });
    const result = await response.json();
    setActivationStatus(response.ok ? 'License activated. You can now use your Loop key in the macOS app.' : (result.error ?? 'We could not activate that license.'));
  }

  return (
    <main className="noise min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2 text-[15px] font-semibold tracking-tight"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500 text-white"><Icon name="spark" size={15} /></span>loop</a>
        <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex"><a href="#product" className="transition hover:text-white">Product</a><a href="#pricing" className="transition hover:text-white">Pricing</a><a href="#faq" className="transition hover:text-white">FAQ</a></div>
        <a href="#early-access" className="rounded-full border hairline bg-white/[.04] px-4 py-2 text-sm text-zinc-200 transition hover:border-violet-400/60 hover:bg-violet-500/10">Get early access</a>
      </nav>

      <section id="top" className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 text-center lg:px-8 lg:pb-32 lg:pt-28">
        <div className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border hairline bg-white/[.035] px-3 py-1.5 text-xs text-zinc-400"><span className="pulse-soft h-1.5 w-1.5 rounded-full bg-violet-400" /> private beta · macOS only</div>
        <h1 className="mx-auto max-w-4xl text-5xl font-medium leading-[.98] tracking-[-.055em] text-white sm:text-7xl lg:text-[88px]">Stop prompting.<br /><span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-white bg-clip-text text-transparent">Start looping.</span></h1>
        <p className="mx-auto mt-7 max-w-xl text-lg leading-8 text-zinc-400">Loop is a local-first AI engineering team that turns a goal into a plan, code, tests, and a clean handoff — while you stay in control.</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"><a href="#early-access" onClick={() => track('hero_cta')} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-violet-100">Join the private beta <Icon name="arrow" size={16} /></a><a href="#product" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm text-zinc-300 transition hover:bg-white/[.06]"><Icon name="play" size={15} /> See how it works</a></div>

        <div className="glow mx-auto mt-20 max-w-4xl rounded-2xl border hairline bg-[#111115]/90 p-2 text-left shadow-2xl shadow-black/40 sm:p-3">
          <div className="overflow-hidden rounded-xl border hairline bg-[#0d0d10]">
            <div className="flex items-center justify-between border-b hairline px-4 py-3 text-[11px] text-zinc-500"><div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-red-400/70"/><span className="h-2 w-2 rounded-full bg-yellow-400/70"/><span className="h-2 w-2 rounded-full bg-green-400/70"/></div><span className="font-mono">loop / mission-control</span><span className="text-violet-400">● running</span></div>
            <div className="grid min-h-[300px] grid-cols-1 sm:grid-cols-[1.1fr_.9fr]">
              <div className="border-b hairline p-5 sm:border-b-0 sm:border-r"><div className="mb-6 flex items-center justify-between"><div><p className="text-xs text-zinc-500">ACTIVE MISSION</p><p className="mt-1 text-sm text-white">Ship the onboarding flow</p></div><span className="rounded-full bg-violet-400/10 px-2.5 py-1 text-[10px] text-violet-300">4 agents</span></div><div className="space-y-4">{[['Scout', 'Mapping the existing auth surface', 'done'], ['Builder', 'Implementing the first-run experience', 'working'], ['Verifier', 'Writing regression coverage', 'queued']].map(([name, copy, status]) => <div key={name} className="flex items-center gap-3"><span className={`flex h-7 w-7 items-center justify-center rounded-lg border ${status === 'working' ? 'border-violet-400/40 bg-violet-400/10 text-violet-300' : 'hairline bg-white/[.03] text-zinc-500'}`}><Icon name={status === 'done' ? 'check' : 'terminal'} size={13} /></span><div className="min-w-0 flex-1"><p className="text-xs text-zinc-300">{name}</p><p className="truncate text-[11px] text-zinc-600">{copy}</p></div><span className="text-[10px] text-zinc-600">{status}</span></div>)}</div></div>
              <div className="bg-black/10 p-5"><div className="mb-4 flex items-center gap-2 text-xs text-zinc-500"><Icon name="terminal" size={14} /> activity.log</div><div className="space-y-3 font-mono text-[11px] leading-5"><p><span className="text-violet-400">09:41:02</span> <span className="text-zinc-500">scout</span> <span className="text-zinc-300">found 3 integration points</span></p><p><span className="text-violet-400">09:41:18</span> <span className="text-zinc-500">builder</span> <span className="text-zinc-300">opened a local worktree</span></p><p><span className="text-violet-400">09:42:01</span> <span className="text-zinc-500">verifier</span> <span className="text-emerald-300">12 checks passing</span></p><p className="pt-2 text-zinc-600">└ waiting for your review</p></div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="product" className="relative border-t hairline bg-white/[.015] px-6 py-24 lg:px-8 lg:py-32"><div className="mx-auto max-w-6xl"><div className="max-w-2xl"><p className="mb-4 font-mono text-xs uppercase tracking-[.2em] text-violet-300">Your team, in a loop</p><h2 className="text-4xl font-medium tracking-[-.04em] sm:text-5xl">From intent to shipped.<br /><span className="text-zinc-500">Without the tab-hopping.</span></h2></div><div className="mt-16 grid gap-px overflow-hidden rounded-2xl border hairline bg-white/[.1] md:grid-cols-3">{[{icon:'spark' as const, title:'Mission Control', body:'Describe the outcome. Loop breaks it into scoped, reviewable work and keeps the whole mission visible.'},{icon:'terminal' as const, title:'Autonomous agents', body:'Specialists scout, build, test, and document in parallel — each with a clear job and an audit trail.'},{icon:'shield' as const, title:'Local by default', body:'Your code stays on your Mac. Loop works alongside your existing tools and AI subscriptions.'}].map((item) => <div key={item.title} className="bg-[#101014] p-7"><div className="mb-12 flex h-9 w-9 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-400/10 text-violet-300"><Icon name={item.icon} size={17} /></div><h3 className="text-lg text-white">{item.title}</h3><p className="mt-3 text-sm leading-6 text-zinc-500">{item.body}</p></div>)}</div></div></section>

      <section className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-32"><div className="grid items-center gap-16 lg:grid-cols-[.8fr_1.2fr]"><div><p className="mb-4 font-mono text-xs uppercase tracking-[.2em] text-violet-300">A calmer way to build</p><h2 className="text-4xl font-medium tracking-[-.04em] sm:text-5xl">The loop is the interface.</h2><p className="mt-6 max-w-md text-base leading-7 text-zinc-500">You set the direction. Loop handles the coordination. Every agent action is observable, interruptible, and yours to approve.</p></div><div className="space-y-3">{['Give Loop a mission in plain English', 'Watch agents explore, build, and verify locally', 'Review the diff, ask for a change, or ship it'].map((text, i) => <div key={text} className="flex items-center gap-4 rounded-xl border hairline bg-white/[.025] p-4"><span className="flex h-8 w-8 items-center justify-center rounded-full border border-violet-400/25 bg-violet-400/10 font-mono text-xs text-violet-300">0{i+1}</span><span className="text-sm text-zinc-300">{text}</span><Icon name="check" size={15} /></div>)}</div></div></section>

      <section id="pricing" className="border-y hairline bg-[#0e0e12] px-6 py-24 lg:px-8 lg:py-28"><div className="mx-auto max-w-6xl"><div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end"><div><p className="mb-4 font-mono text-xs uppercase tracking-[.2em] text-violet-300">Early access pricing</p><h2 className="text-4xl font-medium tracking-[-.04em] sm:text-5xl">Simple by design.</h2></div><p className="max-w-sm text-sm leading-6 text-zinc-500">Try the full experience for seven days. Keep your Founder’s Edition forever with one payment.</p></div><div className="mt-12 grid gap-4 md:grid-cols-2"><div className="rounded-2xl border hairline bg-white/[.025] p-7"><p className="text-sm text-zinc-400">Private beta</p><p className="mt-4 text-4xl tracking-tight text-white">7 days <span className="text-lg text-zinc-600">free</span></p><div className="my-7 h-px bg-white/[.08]"/><ul className="space-y-3 text-sm text-zinc-400">{['Full access to Mission Control','All autonomous agent roles','Local execution on macOS','Bring your own AI subscriptions'].map(t => <li key={t} className="flex gap-2"><Icon name="check" size={16} />{t}</li>)}</ul><a href="#early-access" onClick={() => track('trial_cta')} className="mt-8 block rounded-full border hairline py-3 text-center text-sm text-white transition hover:border-violet-400/50 hover:bg-violet-500/10">Start your free trial</a></div><div className="relative overflow-hidden rounded-2xl border border-violet-400/40 bg-gradient-to-br from-violet-500/[.16] to-white/[.025] p-7"><span className="absolute right-5 top-5 rounded-full bg-violet-400/15 px-2.5 py-1 text-[10px] uppercase tracking-wider text-violet-200">limited early access</span><p className="text-sm text-violet-200">Founder&apos;s Edition</p><p className="mt-4 text-4xl tracking-tight text-white">$29 <span className="text-lg text-zinc-500">one-time</span></p><div className="my-7 h-px bg-violet-300/15"/><ul className="space-y-3 text-sm text-zinc-300">{['Everything in the private beta','Founder pricing, locked forever','Priority product feedback loop','No recurring subscription to Loop'].map(t => <li key={t} className="flex gap-2"><Icon name="check" size={16} />{t}</li>)}</ul>{checkoutUrl ? <a href={checkoutUrl} target="_blank" rel="noreferrer" onClick={() => track('checkout_click')} className="mt-8 block rounded-full bg-white py-3 text-center text-sm font-semibold text-black transition hover:bg-violet-100">Get Founder&apos;s Edition <Icon name="external" size={14} /></a> : <button disabled className="mt-8 w-full cursor-not-allowed rounded-full bg-white/10 py-3 text-sm font-semibold text-zinc-500">Checkout coming soon</button>}<p className="mt-3 text-center text-[11px] text-zinc-600">Secure checkout and license delivery by Freemius.</p></div></div></div></section>

      <section id="early-access" className="relative mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-32"><div className="mx-auto max-w-xl text-center"><span className="mx-auto mb-6 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-400/10 text-violet-300"><Icon name="spark" size={18} /></span><h2 className="text-4xl font-medium tracking-[-.04em] sm:text-5xl">Build in the loop.</h2><p className="mt-5 text-zinc-500">We’re inviting a small group of macOS engineers into the first release. Leave your email and we’ll send an invite when your spot is ready.</p>{joined ? <div className="mt-8 rounded-xl border border-emerald-400/20 bg-emerald-400/[.06] p-4 text-sm text-emerald-200">You&apos;re on the list. We&apos;ll be in touch at {email}.</div> : <form onSubmit={joinWaitlist} className="mt-8 flex flex-col gap-2 sm:flex-row"><input aria-label="Email address" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" className="min-w-0 flex-1 rounded-full border hairline bg-white/[.04] px-5 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-violet-400/60"/><button className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-violet-100">Request an invite</button></form>}<p className="mt-4 text-xs text-zinc-600">No spam. Just product updates and your invite.</p></div></section>

      <section className="border-t hairline bg-white/[.015] px-6 py-20 lg:px-8"><div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2"><div><p className="mb-4 font-mono text-xs uppercase tracking-[.2em] text-violet-300">Already have access?</p><h2 className="text-3xl font-medium tracking-[-.03em]">Activate a license</h2><p className="mt-4 max-w-md text-sm leading-6 text-zinc-500">Enter the key from your Freemius purchase. Loop sends it to the server-side Freemius activation endpoint; the key is not stored by this site.</p></div><form onSubmit={activate} className="self-center"><div className="grid gap-2 sm:grid-cols-2"><input aria-label="Your name" required value={activationName} onChange={e => setActivationName(e.target.value)} placeholder="Your name" className="rounded-lg border hairline bg-white/[.04] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-700 focus:border-violet-400/60"/><input aria-label="Purchase email" required type="email" value={activationEmail} onChange={e => setActivationEmail(e.target.value)} placeholder="Purchase email" className="rounded-lg border hairline bg-white/[.04] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-700 focus:border-violet-400/60"/><input aria-label="License key" value={activation} onChange={e => setActivation(e.target.value)} placeholder="LOOP-XXXX-XXXX" className="min-w-0 flex-1 rounded-lg border hairline bg-white/[.04] px-4 py-3 font-mono text-sm text-white outline-none placeholder:text-zinc-700 focus:border-violet-400/60"/><button disabled={!activation || !activationEmail || !activationName} className="rounded-lg border hairline bg-white/[.06] px-4 py-3 text-sm text-zinc-300 disabled:cursor-not-allowed disabled:opacity-40">Activate</button></div>{activationStatus && <p className="mt-3 text-xs text-amber-300/80">{activationStatus}</p>}</form></div></section>

      <section id="faq" className="mx-auto max-w-6xl px-6 py-24 lg:px-8"><div className="mx-auto max-w-2xl"><p className="mb-4 font-mono text-xs uppercase tracking-[.2em] text-violet-300">The fine print</p><h2 className="text-3xl font-medium tracking-[-.03em]">Good questions.</h2><div className="mt-10 divide-y hairline">{[['Is Loop a cloud service?', 'No. Loop is a macOS app designed for local-first execution. The website and desktop engine are separate products.'],['Do I need an AI subscription?', 'Yes. Loop orchestrates the AI tools you already use. You bring your own AI subscriptions and credentials.'],['What does early access mean?', 'The product is actively being shaped with a small group of users. Some features and integrations may change before general availability.'],['Is my code sent to Loop?', 'Loop is designed to keep your source on your Mac. Review the desktop app’s privacy settings and provider terms for the AI services you connect.']].map(([q,a]) => <details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between text-sm text-zinc-300"><span>{q}</span><span className="text-xl font-light text-zinc-600 transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-xl text-sm leading-6 text-zinc-500">{a}</p></details>)}</div></div></section>

      <footer className="border-t hairline px-6 py-8 lg:px-8"><div className="mx-auto flex max-w-6xl flex-col gap-5 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between"><span className="flex items-center gap-2 text-sm font-semibold text-zinc-300"><span className="flex h-6 w-6 items-center justify-center rounded-md bg-violet-500 text-white"><Icon name="spark" size={13} /></span>loop</span><div className="flex gap-5"><a href="/privacy" className="hover:text-zinc-300">Privacy</a><a href="/terms" className="hover:text-zinc-300">Terms</a><span>© 2026 Loop</span></div></div></footer>
    </main>
  );
}
