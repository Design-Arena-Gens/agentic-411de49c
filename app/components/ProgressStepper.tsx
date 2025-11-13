'use client';

import { motion } from 'framer-motion';
import clsx from 'clsx';

export function ProgressStepper({ completed }: { completed: number }) {
  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-wide text-slate-400">
        <span>Progress</span>
        <span>{Math.round(completed * 100)}%</span>
      </div>
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-800">
        <motion.div
          className="h-full bg-gradient-to-r from-brand-500 via-brand-400 to-brand-300"
          animate={{ width: `${Math.max(4, completed * 100)}%` }}
          transition={{ ease: 'easeOut', duration: 0.6 }}
        />
        <div
          className={clsx(
            'absolute inset-y-0 w-1 rounded-full bg-white/40 shadow-sm transition-all',
            completed >= 1 ? 'right-0' : ''
          )}
          style={{ left: `calc(${Math.max(4, completed * 100)}% - 2px)` }}
        />
      </div>
    </div>
  );
}
