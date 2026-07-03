import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import BackgroundBlobs from "@/components/BackgroundBlobs";
import ResultCard from "@/components/ResultCard";
import ShareButton from "@/components/ShareButton";
import { getPersona } from "@/lib/mbti/personas";

interface ResultPageProps {
  params: Promise<{ mbti: string }>;
}

export async function generateMetadata({ params }: ResultPageProps): Promise<Metadata> {
  const { mbti } = await params;
  const persona = getPersona(mbti);

  if (!persona) {
    return { title: "IT 부캐 테스트" };
  }

  return {
    title: `나의 IT 부캐는 ${persona.title} (${persona.type})`,
    description: persona.tagline,
  };
}

export default async function ResultPage({ params }: ResultPageProps) {
  const { mbti } = await params;
  const persona = getPersona(mbti);

  if (!persona) {
    notFound();
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <BackgroundBlobs />
      <div className="flex w-full flex-col items-center gap-6">
        <ResultCard persona={persona} />

        <div className="flex w-full max-w-md flex-col gap-3">
          <ShareButton />
          <Link
            href="/quiz"
            className="w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-4 text-center text-sm font-bold text-white shadow-lg shadow-indigo-900/40 transition-all hover:scale-105 sm:text-base"
          >
            🔄 테스트 다시 하기
          </Link>
          <Link
            href="/"
            className="w-full rounded-2xl px-6 py-3 text-center text-xs font-medium text-white/50 transition-colors hover:text-white/80"
          >
            메인으로 돌아가기
          </Link>
        </div>
      </div>
    </main>
  );
}
