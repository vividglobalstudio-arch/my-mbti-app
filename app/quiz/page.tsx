"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import BackgroundBlobs from "@/components/BackgroundBlobs";
import ProgressBar from "@/components/ProgressBar";
import QuestionCard from "@/components/QuestionCard";
import { QUESTIONS } from "@/lib/mbti/questions";
import { calculateMbti } from "@/lib/mbti/scoring";
import { Letter } from "@/lib/mbti/types";
import { saveMbtiResult } from "@/lib/supabase/results";

const FADE_DURATION = 280;

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Letter[]>([]);
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<"quiz" | "loading">("quiz");
  const hasNavigated = useRef(false);

  const currentQuestion = QUESTIONS[currentIndex];

  const handleSelect = (value: Letter) => {
    setVisible(false);

    setTimeout(() => {
      const nextAnswers = [...answers, value];
      setAnswers(nextAnswers);

      if (currentIndex + 1 < QUESTIONS.length) {
        setCurrentIndex((prev) => prev + 1);
        setVisible(true);
      } else {
        setPhase("loading");
      }
    }, FADE_DURATION);
  };

  useEffect(() => {
    if (phase !== "loading" || hasNavigated.current) return;
    hasNavigated.current = true;

    const mbti = calculateMbti(answers);

    const run = async () => {
      await saveMbtiResult(mbti, answers);
      setTimeout(() => {
        router.push(`/result/${mbti}`);
      }, 1400);
    };

    run();
  }, [phase, answers, router]);

  if (phase === "loading") {
    return (
      <main className="relative flex min-h-screen flex-col items-center justify-center px-6">
        <BackgroundBlobs />
        <div className="flex flex-col items-center gap-6 text-center animate-fade-in">
          <div className="h-16 w-16 animate-spin-slow rounded-full border-4 border-white/10 border-t-cyan-400" />
          <p className="text-lg font-bold text-white">
            당신의 IT 부캐를 분석하고 있어요
          </p>
          <p className="text-sm text-white/60">
            8개의 답변을 바탕으로 결과를 계산하는 중...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <BackgroundBlobs />
      <div className="w-full max-w-md">
        <div className="mb-10">
          <ProgressBar current={currentIndex + 1} total={QUESTIONS.length} />
        </div>
        <QuestionCard question={currentQuestion} visible={visible} onSelect={handleSelect} />
      </div>
    </main>
  );
}
