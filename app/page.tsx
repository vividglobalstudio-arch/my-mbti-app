import Link from "next/link";
import BackgroundBlobs from "@/components/BackgroundBlobs";
import CounterBanner from "@/components/CounterBanner";

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <BackgroundBlobs />

      <div className="flex w-full max-w-md flex-col items-center text-center">
        <div className="mb-6 animate-fade-in">
          <CounterBanner />
        </div>

        <p className="mb-3 text-sm font-semibold tracking-widest text-cyan-300 animate-fade-in">
          MY IT ALTER-EGO MBTI
        </p>

        <h1 className="mb-4 text-3xl font-black leading-tight text-white sm:text-4xl animate-fade-in">
          출근길 내 모습으로 알아보는
          <br />
          <span className="text-gradient">&lsquo;IT 부캐&rsquo;</span> 테스트
        </h1>

        <p className="mb-10 text-sm leading-relaxed text-white/70 sm:text-base animate-fade-in">
          협업 스타일부터 위기 대처법까지, 내 MBTI 유형에 맞는
          <br className="hidden sm:block" />
          IT 직무 페르소나는?
        </p>

        <Link
          href="/quiz"
          className="group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-8 py-4 text-base font-bold text-white shadow-xl shadow-indigo-900/50 transition-all hover:scale-105"
        >
          <span className="relative z-10">내 IT 부캐 확인하러 가기 ➔</span>
          <span className="absolute inset-0 -translate-x-full bg-white/20 shimmer-bg opacity-0 transition-opacity group-hover:opacity-100" />
        </Link>

        <p className="mt-6 text-xs text-white/40">
          8개의 질문 · 약 1분 소요 · 16가지 IT 직장인 페르소나
        </p>
      </div>
    </main>
  );
}
