import Link from "next/link";
import BackgroundBlobs from "@/components/BackgroundBlobs";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <BackgroundBlobs />
      <p className="mb-2 text-5xl">🤔</p>
      <h1 className="mb-2 text-xl font-bold text-white">페이지를 찾을 수 없어요</h1>
      <p className="mb-8 text-sm text-white/60">잘못된 결과 링크이거나 존재하지 않는 페이지예요.</p>
      <Link
        href="/"
        className="rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:scale-105"
      >
        메인으로 돌아가기
      </Link>
    </main>
  );
}
