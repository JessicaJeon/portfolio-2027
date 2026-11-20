"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Bot, Layers, Rocket, Zap, type LucideIcon } from "lucide-react";
import { executiveMetrics } from "@/data/portfolioData";

/** 지표 순서에 맞춘 아이콘 (지표가 늘어나면 마지막 아이콘을 반복 사용) */
const ICONS: LucideIcon[] = [Layers, Bot, Zap, Rocket];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ImpactMetrics() {
  const reduce = useReducedMotion();

  const grid: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  };

  return (
    <section
      id="impact"
      aria-labelledby="impact-title"
      className="relative isolate overflow-hidden bg-ink px-6 py-20 sm:py-24"
    >
      {/* 글래스 카드 뒤로 비치는 은은한 컬러 */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[15%] top-1/2 size-[420px] -translate-y-1/2 rounded-full bg-accent/[0.06] blur-[110px]" />
        <div className="absolute right-[10%] top-1/3 size-[360px] rounded-full bg-emerald-400/[0.04] blur-[110px]" />
      </div>

      <div className="mx-auto max-w-6xl">
        <h2 id="impact-title" className="mb-8 font-mono text-xs tracking-[0.3em] text-accent">
          IMPACT METRICS
        </h2>

        <motion.dl
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {executiveMetrics.map((m, i) => {
            const Icon = ICONS[Math.min(i, ICONS.length - 1)];
            return (
              <motion.div
                key={m.label}
                variants={item}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-xl transition-colors duration-500 hover:border-accent/30 hover:bg-white/[0.05]"
              >
                {/* 상단 하이라이트 라인 (글래스 엣지) */}
                <span
                  aria-hidden
                  className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
                <div className="flex items-center justify-between">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-neutral-500">
                    {m.label}
                  </dt>
                  <Icon
                    aria-hidden
                    className="size-4 text-neutral-600 transition-colors duration-500 group-hover:text-accent"
                    strokeWidth={1.75}
                  />
                </div>
                <dd className="mt-4 whitespace-nowrap text-[clamp(1.75rem,2.4vw,2rem)] font-bold leading-none tracking-tight text-white">
                  {m.value}
                </dd>
                <dd className="mt-3 text-[13px] leading-relaxed text-neutral-400">{m.subtext}</dd>
              </motion.div>
            );
          })}
        </motion.dl>
      </div>
    </section>
  );
}
