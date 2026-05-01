import { minds } from "../../lib/minds";
import { Button, Card, Nav, Footer } from "../../components/ui";
export default function MindsPage() {
  return <main className="min-h-screen bg-[#05060a] text-white"><div className="fixed inset-0 seeker-noise" /><div className="relative z-10"><Nav />
    <section className="mx-auto max-w-7xl px-5 py-20">
      <div className="max-w-3xl"><div className="text-xs tracking-[0.35em] text-zinc-500">THE PANTHEON</div><h1 className="mt-4 text-5xl font-black sm:text-7xl">Every mind solves a different night.</h1><p className="mt-5 text-xl text-zinc-300">Choose familiar support or unlock mythic intelligence. The goal is not more talking. The goal is state change.</p></div>
      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        {minds.map((mind) => <Card key={mind.id} className="overflow-hidden"><div className="grid md:grid-cols-2"><div className="relative min-h-[360px]"><img src={mind.image} alt={mind.name} className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" /></div><div className="p-8"><div className="flex items-center gap-3"><h2 className="text-4xl font-black">{mind.name}</h2>{!mind.free && <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-black">PRO</span>}</div><p className="mt-3 text-xl italic text-cyan-200">“{mind.quote}”</p><p className="mt-5 text-zinc-300">{mind.purpose}</p><div className="mt-6 rounded-2xl bg-black/30 p-4"><div className="text-xs tracking-[0.25em] text-zinc-500">COMPANION PRESENCE</div><div className="mt-2 text-lg font-bold">{mind.roomCompanion}</div><div className="mt-1 text-sm text-zinc-400">{mind.companionMeaning}</div></div><Button href="/login" className="mt-6">Choose {mind.name}</Button></div></div></Card>)}
      </div>
    </section><Footer /></div></main>
}
