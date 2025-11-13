'use client';

import { motion } from 'framer-motion';
import { LightBulbIcon, BoltIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

const insights = [
  {
    icon: LightBulbIcon,
    title: 'Creative Resonance',
    copy: 'Map how you ideate, collaborate, and recharge so projects feel magnetic rather than draining.'
  },
  {
    icon: BoltIcon,
    title: 'Leadership Leverage',
    copy: 'Translate your MBTI type into daily rituals that keep you grounded and decisive when stakes rise.'
  },
  {
    icon: GlobeAltIcon,
    title: 'Team Dynamics',
    copy: 'Spot complementary strengths across your crew to orchestrate workflows with playful precision.'
  }
];

export function InsightPanel() {
  return (
    <section className="mt-24 grid gap-6 md:grid-cols-3">
      {insights.map(({ icon: Icon, title, copy }, index) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          className="rounded-3xl border border-white/5 bg-white/[0.04] p-6 shadow-lg shadow-brand-500/10"
        >
          <div className="mb-4 inline-flex rounded-full bg-brand-500/10 p-3">
            <Icon className="h-6 w-6 text-brand-200" />
          </div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="mt-3 text-sm text-slate-300">{copy}</p>
        </motion.div>
      ))}
    </section>
  );
}
