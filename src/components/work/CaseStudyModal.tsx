"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Lightbulb,
  Lock,
  TriangleAlert,
  TrendingUp,
  X,
  type LucideIcon,
} from "lucide-react";
import type { ProjectCaseStudy } from "@/data/portfolioData";
import ProjectThumbnail from "./ProjectThumbnail";

type Props = {
  study: ProjectCaseStudy | null;
  onClose: () => void;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/** 케이스 스터디 상세 — Problem → Solution → Impact */
export default function CaseStudyModal({ study, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // ESC 닫기 + 배경 스크롤 잠금 + 포커스 관리
  useEffect(() => {
    if (!study) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus();
    };
  }, [study, onClose]);

  const showLive = !!study?.liveUrl && !study?.liveRestricted;

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-modal-title"
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-3xl border border-line bg-[#141414] shadow-2xl sm:rounded-3xl"
          >
            {/* 닫기 (레이아웃을 밀지 않는 sticky 래퍼) */}
            <div className="sticky top-0 z-10 flex h-0 justify-end">
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="케이스 스터디 닫기"
                className="mr-4 mt-4 inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-black/60 text-neutral-300 backdrop-blur-md transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            {/* 썸네일 */}
            <div className="relative aspect-[1200/630] w-full overflow-hidden bg-[#0c0c0c]">
              <ProjectThumbnail
                imageUrl={study.imageUrl ?? null}
                imageAlt={`${study.title} 화면`}
                title={study.title}
                sizes="(min-width: 768px) 768px, 100vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
            </div>

            <div className="px-6 pb-8 sm:px-10 sm:pb-10">
              {/* 헤더 */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium tracking-[0.15em] text-accent">{study.category}</span>
                {study.automationRate && (
                  <>
                    <span aria-hidden className="text-neutral-700">·</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                      AI 자동화 {study.automationRate}
                    </span>
                  </>
                )}
              </div>
              <h3
                id="case-modal-title"
                className="mt-3 text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl"
              >
                {study.title}
              </h3>
              <p className="mt-3 leading-relaxed text-neutral-300">{study.subtitle}</p>

              {/* Problem → Solution → Impact */}
              <ol className="relative mt-10 space-y-8 before:absolute before:bottom-6 before:left-5 before:top-6 before:w-px before:bg-gradient-to-b before:from-zinc-700 before:via-accent/40 before:to-accent">
                <Step icon={TriangleAlert} label="Problem" sub="문제 정의">
                  <p>{study.problem}</p>
                </Step>
                <Step icon={Lightbulb} label="Solution" sub="해결 방안">
                  <p>{study.solution}</p>
                </Step>
                <Step icon={TrendingUp} label="Impact" sub="성과" highlight>
                  <ul className="space-y-2.5">
                    {study.impact.map((line) => (
                      <li key={line} className="flex gap-3">
                        <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent" />
                        <span className="text-neutral-200">{line}</span>
                      </li>
                    ))}
                  </ul>
                </Step>
              </ol>

              {/* 기술 스택 */}
              <ul className="mt-10 flex flex-wrap gap-2" aria-label="사용 기술">
                {study.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-neutral-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              {/* 하단 CTA */}
              {showLive ? (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-ink transition-all duration-300 hover:bg-accent hover:shadow-[0_0_28px_-6px_#00FFAA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  Live Demo 열기
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                  />
                </a>
              ) : study.liveRestricted ? (
                <p className="mt-10 flex items-center justify-center gap-2 rounded-full border border-dashed border-line px-6 py-4 text-sm text-neutral-500">
                  <Lock aria-hidden className="size-3.5" />
                  사내 인증이 필요한 앱입니다 · 면접 시 직접 시연 가능
                </p>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Step({
  icon: Icon,
  label,
  sub,
  highlight = false,
  children,
}: {
  icon: LucideIcon;
  label: string;
  sub: string;
  highlight?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className="relative grid grid-cols-[2.5rem_1fr] gap-4">
      <span
        className={`relative z-10 flex size-10 items-center justify-center rounded-xl ${
          highlight ? "bg-accent text-ink" : "border border-line bg-[#141414] text-neutral-400"
        }`}
      >
        <Icon className="size-[18px]" aria-hidden />
      </span>
      <div>
        <h4 className="flex items-baseline gap-2 text-sm font-semibold text-white">
          {label}
          <span className="text-xs font-normal text-neutral-500">{sub}</span>
        </h4>
        <div className="mt-2 text-[15px] leading-relaxed text-neutral-400">{children}</div>
      </div>
    </li>
  );
}
