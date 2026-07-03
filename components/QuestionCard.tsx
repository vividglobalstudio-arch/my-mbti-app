import { Question, Letter } from "@/lib/mbti/types";

interface QuestionCardProps {
  question: Question;
  visible: boolean;
  onSelect: (value: Letter) => void;
}

export default function QuestionCard({ question, visible, onSelect }: QuestionCardProps) {
  return (
    <div className={visible ? "animate-fade-in" : "animate-fade-out"}>
      <h2 className="mb-8 text-center text-xl font-bold leading-snug text-white sm:text-2xl">
        {question.text}
      </h2>
      <div className="flex flex-col gap-4">
        {question.options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onSelect(option.value)}
            className="group rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-left text-sm font-medium text-white/90 shadow-lg backdrop-blur transition-all hover:scale-105 hover:border-cyan-400/50 hover:bg-white/10 hover:text-white sm:text-base"
          >
            <span className="mr-2 inline-block text-cyan-400 transition-transform group-hover:translate-x-1">
              ➔
            </span>
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
}
