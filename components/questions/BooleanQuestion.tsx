"use client";

import { motion } from "framer-motion";

interface Props {
  value?: boolean;
  onChange: (v: boolean) => void;
}

export default function BooleanQuestion({ value, onChange }: Props) {
  const opts: { v: boolean; label: string }[] = [
    { v: true, label: "Oui" },
    { v: false, label: "Non" },
  ];
  return (
    <div className="grid grid-cols-2 gap-3">
      {opts.map((o, i) => {
        const selected = value === o.v;
        return (
          <motion.button
            key={String(o.v)}
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onChange(o.v)}
            className={`
              rounded-2xl py-6 sm:py-8
              font-medium text-lg
              transition-all duration-200
              ${
                selected
                  ? "bg-gradient-to-br from-[var(--color-brand-500)] to-[var(--color-brand-700)] border border-[var(--color-brand-400)] text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.5)]"
                  : "glass-card text-[var(--color-brand-100)] hover:border-[var(--color-slate-accent)]/20 hover:bg-white/10"
              }
            `}
          >
            {o.label}
          </motion.button>
        );
      })}
    </div>
  );
}
