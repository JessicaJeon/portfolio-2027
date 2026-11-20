"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  CASE_CATEGORIES,
  dxCaseStudies,
  type ProjectCaseStudy,
} from "@/data/portfolioData";
import CaseStudyCard from "@/components/work/CaseStudyCard";
import CaseStudyModal from "@/components/work/CaseStudyModal";

const EASE = [0.22, 1, 0.36, 1] as const;

type Filter = "All" | ProjectCaseStudy["category"];
const FILTERS: Filter[] = ["All", ...CASE_CATEGORIES];

export default function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<ProjectCaseStudy | null>(null);
  const close = useCallback(() => setSelected(null), []);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: dxCaseStudies.length };
    dxCaseStudies.forEach((s) => (map[s.category] = (map[s.category] ?? 0) + 1));
    return map;
  }, []);

  const visible = useMemo(
    () => (filter === "All" ? dxCaseStudies : dxCaseStudies.filter((s) => s.category === filter)),
    [filter]
  );

  // 카드 수가 홀수면 첫 카드를 와이드로 → 2열 그리드에 빈칸이 생기지 않음
  const firstIsWide = visible.length % 2 === 1;

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative scroll-mt-16 bg-ink px-6 py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl">
        {/* 섹션 헤더 */}
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-accent">FEATURED WORK · CASE STUDIES</p>
            <h2
              id="work-title"
              className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-tight tracking-[-0.03em] text-white"
            >
              직접 만들고, 배포하고,
              <br className="hidden sm:block" /> 비용을 줄였습니다.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-neutral-400">
            모든 케이스는 <span className="text-white">Problem → Solution → Impact</span> 흐름으로
            정리했습니다. 실제 구동되는 앱을 직접 확인해 보세요.
          </p>
        </motion.header>

        {/* 카테고리 필터 탭 */}
        <div
          role="tablist"
          aria-label="케이스 스터디 카테고리"
          className="-mx-6 mb-10 flex gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
        >
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="case-grid"
                onClick={() => setFilter(f)}
                className={`relative isolate shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active
                    ? "border-transparent text-ink"
                    : "border-line text-neutral-400 hover:border-neutral-600 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="case-filter-active"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full bg-accent"
                  />
                )}
                {f}
                <span className={`ml-2 font-mono text-[11px] ${active ? "text-ink/60" : "text-neutral-600"}`}>
                  {counts[f] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* 카드 그리드 */}
        <LayoutGroup>
          <motion.div
            id="case-grid"
            role="tabpanel"
            layout
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {visible.map((study, i) => (
                <CaseStudyCard
                  key={study.id}
                  study={study}
                  index={i}
                  wide={firstIsWide && i === 0}
                  onOpen={setSelected}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      {/* 모달은 카드(transform 적용) 바깥에 렌더링 */}
      <CaseStudyModal study={selected} onClose={close} />
    </section>
  );
}
