"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/types/project";
import ProjectThumbnail from "./ProjectThumbnail";
import { ArrowUpRightIcon, CheckIcon, CloseIcon } from "@/components/ui/icons";

type Props = {
  project: Project | null;
  onClose: () => void;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/** 상세 성과 모달 — STAR 기법(배경 → 과제 → 행동 → 결과) */
export default function ProjectModal({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // ESC 닫기 + 배경 스크롤 잠금 + 닫기 버튼 포커스
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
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
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-3xl border border-line bg-[#141414] shadow-2xl sm:rounded-3xl"
          >
            {/* 닫기 — 높이 0의 sticky 래퍼로 레이아웃을 밀지 않고 스크롤 시에도 상단 고정 */}
            <div className="sticky top-0 z-10 flex h-0 justify-end">
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="상세 보기 닫기"
                className="mr-4 mt-4 inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-black/60 text-neutral-300 backdrop-blur-md transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
              >
                <CloseIcon className="size-4" />
              </button>
            </div>

            {/* 썸네일 */}
            <div
              className={`relative w-full overflow-hidden bg-[#0c0c0c] ${
                project.featured ? "aspect-[16/9]" : "aspect-[1200/630]"
              }`}
            >
              <ProjectThumbnail
                imageUrl={project.imageUrl}
                imageAlt={project.imageAlt}
                title={project.title}
                sizes="(min-width: 768px) 768px, 100vw"
                anchorTopLeft={project.featured}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
            </div>

            <div className="px-6 pb-8 sm:px-10 sm:pb-10">
              {/* 헤더 */}
              <p className="text-xs font-medium tracking-[0.2em] text-accent">{project.category}</p>
              <h3
                id="project-modal-title"
                className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-500">역할 · {project.role}</p>
              <p className="mt-5 leading-relaxed text-neutral-300">{project.summary}</p>

              {/* 성과 수치 */}
              {project.metrics.length > 0 && (
                <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="rounded-2xl border border-line bg-white/[0.02] p-5">
                      <dt className="text-xs text-neutral-500">{m.label}</dt>
                      <dd className="mt-1 text-3xl font-bold tracking-tight text-accent">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {/* STAR */}
              <div className="mt-10 space-y-8">
                <StarBlock letter="S" label="배경 · Situation">
                  <p>{project.details.situation}</p>
                </StarBlock>
                <StarBlock letter="T" label="과제 · Task">
                  <p>{project.details.task}</p>
                </StarBlock>
                <StarBlock letter="A" label="행동 · Action">
                  <BulletList items={project.details.action} />
                </StarBlock>
                <StarBlock letter="R" label="결과 · Result" highlight>
                  <BulletList items={project.details.result} check />
                </StarBlock>
              </div>

              {/* 주요 기능 */}
              {project.features.length > 0 && (
                <section className="mt-10 rounded-2xl border border-line bg-white/[0.02] p-6">
                  <h4 className="text-sm font-semibold text-white">주요 기능</h4>
                  <BulletList items={project.features} className="mt-4" />
                </section>
              )}

              {/* 기술 스택 */}
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="사용 기술">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-neutral-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-ink transition-all duration-300 hover:bg-accent hover:shadow-[0_0_28px_-6px_#00FFAA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {project.liveLabel ?? "Live App 보러가기"}
                  <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function StarBlock({
  letter,
  label,
  highlight = false,
  children,
}: {
  letter: string;
  label: string;
  highlight?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="grid grid-cols-[2.5rem_1fr] gap-4">
      <span
        aria-hidden
        className={`flex size-10 items-center justify-center rounded-xl font-mono text-sm font-bold ${
          highlight ? "bg-accent text-ink" : "border border-line text-neutral-400"
        }`}
      >
        {letter}
      </span>
      <div>
        <h4 className="text-sm font-semibold text-white">{label}</h4>
        <div className="mt-2 text-[15px] leading-relaxed text-neutral-400">{children}</div>
      </div>
    </section>
  );
}

function BulletList({
  items,
  check = false,
  className = "",
}: {
  items: string[];
  check?: boolean;
  className?: string;
}) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-neutral-400">
          {check ? (
            <CheckIcon className="mt-1 size-4 shrink-0 text-accent" />
          ) : (
            <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-neutral-600" />
          )}
          <span className={check ? "text-neutral-200" : ""}>{item}</span>
        </li>
      ))}
    </ul>
  );
}
