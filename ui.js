"use client";
import { useEffect, useState } from "react";
import { minds } from "../lib/minds";
import { Button, Card, Nav, Footer, Stars } from "../components/ui";

function Metric({ number, label }) {
  return <Card className="p-4"><div className="text-2xl font-black sm:text-3xl">{number}</div><div className="mt-1 text-xs text-zinc-400 sm:text-sm">{label}</div></Card>;
}

export default function LandingPage() {
  const [mind, setMind] = useState(0);
  const [email, setEmail] = useState("");
  useEffect(() => { const timer = setInterval(() => setMind((c) => (c + 1) % minds.length), 5200); return () => clearInterval(timer); }, []);
  function joinWaitlist(){ if(!email.trim()) return; localStorage.setItem("seeker_email", email); window.location.href="/success"; }
  const current = minds[mind];

  return (
    <main className="min-h-screen bg-[#05060a] text-white">
      <div className="fixed inset-0 seeker-noise" />
      <div className="fixed inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.03),transparent_25%,rgba(255,255,255,0.02))]" />
      <div className="relative z-10">
        <Nav />
        <section className="mx-auto grid min-h-[92vh] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
          <div className="fade-up">
            <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] tracking-[0.25em] text-zinc-300">AI COMPANIONS FOR REAL NIGHTS</div>
            <h1 className="mt-6 text-5xl font-black leading-[0.95] sm:text-6xl lg:text-8xl">Enter the <span className="bg-gradient-to-r from-amber-300 via-white to-cyan-300 bg-clip-text text-transparent">Pantheon</span> of Minds</h1>
            <p className="mt-6 max-w-xl text-lg text-zinc-300 sm:text-xl">Mythic AI companions built to calm chaos, sharpen focus, and move you forward tonight.</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row"><Button href="/login" className="px-8 py-4">Start Free</Button><Button href="/minds" variant="secondary" className="px-8 py-4">Meet the Minds</Button></div>
            <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4"><Metric number="24/7" label="Always there" /><Metric number="3 min" label="Average reset" /><Metric number="∞" label="No judgment" /></div>
          </div>
          <div className="fade-up">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-cyan-500/10 backdrop-blur-2xl sm:p-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] ring-1 ring-white/10">
                <img src={current.image} alt={current.name} className="absolute inset-0 h-full w-full object-cover breathe" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
                <div className="absolute left-4 top-4 text-[10px] tracking-[0.35em] text-zinc-300">LIVE COMPANION</div>
                <div className="absolute bottom-0 left-0 right-0 px-6 pb-8">
                  <div className="text-4xl font-black sm:text-5xl">{current.name}</div>
                  <div className="mt-3 italic text-zinc-100">“{current.quote}”</div>
                  <div className="mt-4 text-zinc-300">{current.tone}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20">
          <div className="mb-10 text-center">
            <div className="text-xs tracking-[0.35em] text-zinc-500">THE ROOM</div>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">A sanctuary that feels like somewhere</h2>
            <p className="mx-auto mt-4 max-w-2xl text-zinc-400">SEEKER feels less like opening an app and more like returning to a room that holds you steady.</p>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-gold">
            <div className="relative aspect-[16/9] min-h-[380px]">
              <img src="/gothic_study_by_firelight_and_moonlight.png" alt="Seeker room" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/10" />
              <div className="absolute bottom-0 left-0 right-0 grid gap-4 p-6 md:grid-cols-3">
                <Card className="bg-black/40 p-5"><div className="text-sm uppercase tracking-[0.2em] text-zinc-400">Atmosphere</div><div className="mt-2 text-lg font-bold">Firelight, rain, moonlight</div></Card>
                <Card className="bg-black/40 p-5"><div className="text-sm uppercase tracking-[0.2em] text-zinc-400">Presence</div><div className="mt-2 text-lg font-bold">A beast at your side</div></Card>
                <Card className="bg-black/40 p-5"><div className="text-sm uppercase tracking-[0.2em] text-zinc-400">Feeling</div><div className="mt-2 text-lg font-bold">“You’re here. Good. Sit. We plan.”</div></Card>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20">
          <div className="mb-10 text-center"><div className="text-xs tracking-[0.35em] text-zinc-500">MEET THE MINDS</div><h2 className="mt-4 text-4xl font-black sm:text-5xl">Choose the state you need now</h2></div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {minds.map((item, index) => (
              <button key={item.name} onClick={() => setMind(index)} className={`overflow-hidden rounded-3xl border text-left transition ${mind === index ? "border-white bg-white/10 shadow-xl shadow-cyan-500/10" : "border-white/10 bg-white/5 hover:bg-white/10"}`}>
                <div className="relative h-80">
                  <img src={item.image} alt={item.name} className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5"><div className="text-2xl font-black">{item.name}</div><div className="mt-2 italic text-zinc-200">“{item.quote}”</div><div className="mt-4 text-sm text-zinc-300">{item.label}</div>{!item.free && <div className="mt-3 inline-flex rounded-full bg-white px-3 py-1 text-xs font-black text-black">MYTHIC PRO</div>}</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-5 py-20 md:grid-cols-3">
          <Card className="p-8"><div className="text-3xl font-black">Private Room</div><div className="mt-3 text-zinc-300">Your sanctuary remembers your progress. The experience begins like returning home, not opening a tool.</div></Card>
          <Card className="p-8"><div className="text-3xl font-black">Daily Reset</div><div className="mt-3 text-zinc-300">When the night gets loud, SEEKER gives you a presence, a plan, and one next move.</div></Card>
          <Card className="p-8"><div className="text-3xl font-black">Real Momentum</div><div className="mt-3 text-zinc-300">The goal is not endless chatting. The goal is leaving clearer than you arrived.</div></Card>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20">
          <div className="mb-10 text-center"><h2 className="text-4xl font-black sm:text-5xl">People return for the feeling.</h2><p className="mt-4 text-zinc-400">A companion. A room. A reset. A reason not to spiral.</p></div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="p-8"><Stars /><div className="text-zinc-200">“I opened this at 1am and actually felt calmer.”</div></Card>
            <Card className="p-8"><Stars /><div className="text-zinc-200">“Strategist said one sentence and I got moving.”</div></Card>
            <Card className="p-8"><Stars /><div className="text-zinc-200">“Way better than doomscrolling.”</div></Card>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-5 py-24 text-center">
          <h2 className="text-5xl font-black sm:text-6xl">Tonight can go one of two ways.</h2>
          <p className="mt-5 text-xl text-zinc-300">Spiral. Or enter the room.</p>
          <div className="mt-10 flex justify-center"><Button href="/login" className="px-10 py-4">Enter SEEKER →</Button></div>
          <div className="mx-auto mt-10 max-w-md">
            <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email for early access" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none placeholder:text-zinc-500" />
            <Button onClick={joinWaitlist} className="mt-3 w-full py-4">Join Waitlist</Button>
          </div>
        </section>
        <Footer />
      </div>
    </main>
  );
}
