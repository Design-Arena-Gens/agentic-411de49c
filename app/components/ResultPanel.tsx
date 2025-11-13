'use client';

import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { typeLibrary, type MbtiType } from '../data/types';
import type { AxisScore } from '../lib/calc';

const axisCopy: Record<string, string> = {
  EI: 'Extraversion vs Introversion',
  SN: 'Sensing vs Intuition',
  TF: 'Thinking vs Feeling',
  JP: 'Judging vs Perceiving'
};

type Props = {
  type: MbtiType;
  axisScores: AxisScore[];
  onRestart: () => void;
};

export function ResultPanel({ type, axisScores, onRestart }: Props) {
  const descriptor = typeLibrary[type];
  const quadrant = type
    .split('')
    .map((letter, index) => `${axisScores[index]?.axis ?? ''}:${letter}`)
    .join(' • ');

  return (
    <motion.section
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-12 space-y-10 rounded-3xl border border-white/5 bg-white/[0.03] p-8 shadow-xl backdrop-blur"
    >
      <header className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-200">Your MBTI Profile</p>
        <h2 className="text-4xl font-bold text-white">
          {type} · {descriptor.name}
        </h2>
        <p className="text-base text-slate-300">{descriptor.headline}</p>
        <p className="text-xs uppercase tracking-wide text-slate-500">{quadrant}</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-200">
            Amplify These Strengths
          </h3>
          <ul className="space-y-2 text-sm text-slate-200">
            {descriptor.strengths.map((strength) => (
              <li key={strength} className="flex gap-2">
                <span className="mt-1 inline-flex h-1.5 w-1.5 rounded-full bg-brand-300" />
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-200">
            Growth Invitations
          </h3>
          <ul className="space-y-2 text-sm text-slate-200">
            {descriptor.growth.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1 inline-flex h-1.5 w-1.5 rounded-full bg-white/50" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-4">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-200">Axis Dynamics</h3>
        {axisScores.map((axisScore) => {
          const { positiveLabel, negativeLabel, weighted, axis } = axisScore;
          const normalized = (weighted + 1) / 2; // 0 to 1
          return (
            <Fragment key={axis}>
              <div className="flex items-center justify-between text-xs uppercase text-slate-400">
                <span>
                  {negativeLabel} · {axisCopy[axis]}
                </span>
                <span>{positiveLabel}</span>
              </div>
              <div className="relative h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand-500 via-brand-400 to-brand-300"
                  initial={{ width: 0 }}
                  animate={{ width: `${normalized * 100}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-semibold text-white/80">
                  {weighted > 0 ? positiveLabel : negativeLabel}
                </span>
              </div>
            </Fragment>
          );
        })}
      </div>

      <footer className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={onRestart}
          className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-brand-400/70 hover:bg-brand-500/20"
        >
          Retake the quiz
        </button>
        <a
          href={`https://www.16personalities.com/${type.toLowerCase()}-personality`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm text-brand-200 transition hover:text-brand-100"
        >
          Deep dive this archetype →
        </a>
      </footer>
    </motion.section>
  );
}
