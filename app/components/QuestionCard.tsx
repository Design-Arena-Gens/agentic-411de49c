'use client';

import { motion } from 'framer-motion';
import type { QuizQuestion } from '../data/questions';

type Props = {
  question: QuizQuestion;
  index: number;
  total: number;
  value: 1 | -1 | 0;
  onChange: (value: 1 | -1) => void;
};

export function QuestionCard({ question, index, total, value, onChange }: Props) {
  const progressLabel = `${index + 1} / ${total}`;
  return (
    <motion.article
      layout
      className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-500/60 via-brand-400/60 to-brand-300/60" />
      <header className="mb-6 flex items-center justify-between gap-3 text-sm text-slate-400">
        <span className="rounded-full bg-white/5 px-3 py-1 font-medium text-brand-200">{question.axis}</span>
        <span>{progressLabel}</span>
      </header>
      <h3 className="mb-5 text-xl font-semibold text-white">{question.prompt}</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {question.options.map((option) => {
          const isSelected = value === option.score;
          return (
            <button
              key={option.label}
              type="button"
              onClick={() => onChange(option.score)}
              className="group/button relative flex h-full flex-col rounded-2xl border border-white/5 bg-white/[0.04] p-5 text-left text-slate-200 transition hover:border-brand-400/60 hover:bg-brand-500/10"
            >
              <span className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand-200">
                {option.score === 1 ? 'Option A' : 'Option B'}
              </span>
              <p className="flex-1 text-base leading-relaxed text-white/90">{option.label}</p>
              <span className="mt-4 text-xs text-slate-400">{option.description}</span>
              {isSelected && (
                <motion.span
                  layoutId="selected-pill"
                  className="absolute inset-1 rounded-2xl border border-brand-300/80 bg-brand-500/10"
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                />
              )}
            </button>
          );
        })}
      </div>
      <footer className="mt-6 rounded-2xl bg-white/[0.02] p-4 text-sm text-slate-400">
        <strong className="text-brand-200">Why it matters: </strong>
        {question.insight}
      </footer>
    </motion.article>
  );
}
