import { Persona } from "@/lib/mbti/types";

export default function ResultCard({ persona }: { persona: Persona }) {
  return (
    <div className="glass-card w-full max-w-md rounded-2xl p-6 shadow-xl shadow-black/40 animate-fade-in sm:p-8">
      <div className="text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-300">
          나의 IT 부캐
        </p>
        <h1 className="text-2xl font-black leading-tight text-white sm:text-3xl">
          {persona.title}
        </h1>
        <p className="mt-3 inline-block rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-1 text-lg font-black tracking-[0.2em] text-white shadow-md">
          {persona.type}
        </p>
        <p className="mt-4 text-sm italic text-white/70 sm:text-base">&ldquo;{persona.tagline}&rdquo;</p>
      </div>

      <div className="my-6 h-px w-full bg-white/10" />

      <div>
        <h3 className="mb-3 text-sm font-bold text-white/90">✨ 일상 속 나의 특징</h3>
        <ul className="space-y-2">
          {persona.traits.map((trait, index) => (
            <li
              key={index}
              className="flex items-start gap-2 rounded-xl bg-white/5 px-4 py-3 text-sm text-white/80"
            >
              <span className="mt-0.5 text-cyan-400">●</span>
              <span>{trait}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-4">
          <p className="mb-1 text-xs font-bold text-cyan-300">💚 최고의 협업 파트너</p>
          <p className="text-sm font-bold text-white">
            {persona.bestPartner.type} · {persona.bestPartner.title}
          </p>
          <p className="mt-1 text-xs text-white/70">{persona.bestPartner.reason}</p>
        </div>
        <div className="rounded-xl border border-rose-400/30 bg-rose-400/10 p-4">
          <p className="mb-1 text-xs font-bold text-rose-300">⚡ 아쉬운 케미 파트너</p>
          <p className="text-sm font-bold text-white">
            {persona.worstPartner.type} · {persona.worstPartner.title}
          </p>
          <p className="mt-1 text-xs text-white/70">{persona.worstPartner.reason}</p>
        </div>
      </div>
    </div>
  );
}
