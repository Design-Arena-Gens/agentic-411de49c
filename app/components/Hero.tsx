'use client';

import { motion } from 'framer-motion';
import { SparklesIcon } from '@heroicons/react/24/outline';

export function Hero({ onStart }: { onStart: () => void }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-4xl text-center"
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/50 bg-brand-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-brand-200">
        <SparklesIcon className="h-4 w-4" />
        Wired for Wonder
      </div>
      <h1 className="mt-6 text-4xl font-semibold text-white md:text-6xl">
        Decode your operating system.
      </h1>
      <p className="mt-6 text-base leading-relaxed text-slate-300 md:text-lg">
        Inspired by DesignArena&apos;s immersive MBTI experience, this quiz blends reflective prompts with dynamic results so you can align your creative flow with the work that lights you up.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={onStart}
          className="rounded-full bg-gradient-to-r from-brand-500 via-brand-400 to-brand-300 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-brand-500/30 transition hover:brightness-110"
        >
          Begin the journey
        </button>
        <span className="text-xs uppercase tracking-wide text-slate-500">
          12 reflective prompts · ~4 minutes
        </span>
      </div>
    </motion.section>
  );
}
