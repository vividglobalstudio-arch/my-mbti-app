"use client";

import { useEffect, useState } from "react";
import { fetchParticipantCount, subscribeToNewResults } from "@/lib/supabase/results";

export default function CounterBanner() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    fetchParticipantCount().then((value) => {
      if (active) setCount(value);
    });

    const unsubscribe = subscribeToNewResults(() => {
      setCount((prev) => (prev === null ? prev : prev + 1));
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-900/40 animate-fade-in">
      <span>👥</span>
      {count === null ? (
        <span className="h-4 w-40 animate-pulse rounded bg-white/30" />
      ) : (
        <span key={count} className="animate-count-up">
          이미 <strong className="tabular-nums">{count.toLocaleString()}</strong>명의 동료들이 자신의 부캐를 확인했어요!
        </span>
      )}
    </div>
  );
}
