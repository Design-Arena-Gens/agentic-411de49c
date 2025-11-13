'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Hero } from './components/Hero';
import { quizQuestions } from './data/questions';
import { completionRate, defaultResponses, determineType } from './lib/calc';
import { ProgressStepper } from './components/ProgressStepper';
import { QuestionCard } from './components/QuestionCard';
import { ResultPanel } from './components/ResultPanel';
import { InsightPanel } from './components/InsightPanel';

export default function Page() {
  const [started, setStarted] = useState(false);
  const [responses, setResponses] = useState(defaultResponses);

  const completed = completionRate(responses);
  const readyForResults = completed >= 1;
  const result = useMemo(() => determineType(responses), [responses]);

  return (
    <main className="relative overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(123,74,255,0.24),_transparent_55%)]">
      <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(circle,_rgba(138,92,246,0.35)_0%,_rgba(15,23,42,0)_65%)]" />
      <div className="mx-auto max-w-6xl px-6 pb-32 pt-24 md:pb-40">
        <AnimatePresence>
          {!started && (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <Hero
                onStart={() => {
                  setStarted(true);
                  setResponses(defaultResponses);
                }}
              />
              <InsightPanel />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {started && (
            <motion.section
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-16 space-y-12"
            >
              <div className="sticky top-4 z-10 rounded-3xl border border-white/5 bg-slate-950/80 p-6 backdrop-blur">
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold text-white">Your reflections</h2>
                    <p className="text-sm text-slate-400">Tap the option that resonates most for each prompt.</p>
                  </div>
                  <ProgressStepper completed={completed} />
                </div>
              </div>

              <div className="grid gap-10">
                {quizQuestions.map((question, index) => (
                  <QuestionCard
                    key={question.id}
                    question={question}
                    index={index}
                    total={quizQuestions.length}
                    value={responses[question.id]}
                    onChange={(value) =>
                      setResponses((prev) => ({
                        ...prev,
                        [question.id]: prev[question.id] === value ? 0 : value
                      }))
                    }
                  />
                ))}
              </div>

              {readyForResults && (
                <ResultPanel
                  type={result.type}
                  axisScores={result.axisScores}
                  onRestart={() => {
                    setResponses(defaultResponses);
                    setStarted(false);
                  }}
                />
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
