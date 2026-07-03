"use client";

import { useState } from "react";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Fallback for environments without clipboard permission
      const textarea = document.createElement("textarea");
      textarea.value = url;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="w-full rounded-2xl border border-white/15 bg-white/10 px-6 py-4 text-center text-sm font-bold text-white shadow-lg backdrop-blur transition-all hover:scale-105 hover:bg-white/20 sm:text-base"
    >
      {copied ? "✅ 링크가 복사되었어요!" : "🔗 결과 링크 복사하기"}
    </button>
  );
}
