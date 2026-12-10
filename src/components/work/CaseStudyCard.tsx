"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Lock, Plus } from "lucide-react";
import type { ProjectCaseStudy } from "@/data/portfolioData";
import ProjectThumbnail from "./ProjectThumbnail";

type Props = {
  study: ProjectCaseStudy;
  index: number;
  /** 그리드 전체 폭을 쓰는 와이드 카드 (PC에서 이미지 좌 / 내용 우) */
  wide: boolean;
  onOpen: (study: ProjectCaseStudy) => void;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CaseStudyCard({ study, index, wide, onOpen }: Props) {
  const { category, title, subtitle, automationRate, liveUrl, liveRestricted, imageUrl, techStack } =
    study;
  const showLive = !!liveUrl && !liveRestricted;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
      transition={{ duration: 0.5, ease: EASE, delay: index * 0.06 }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface/50 transition-colors duration-500 hover:border-white/15 ${
        wide ? "md:col-span-2 lg:flex-row" : ""
      }`}
    >
      {/* 썸네일 (클릭 시 상세) */}
      <button
        type="button"
        onClick={() => onOpen(study)}
        aria-label={`${title} 상세 보기`}
        className={`relative block overflow-hidden bg-[#0c0c0c] text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
          // 와이드: PC에서 본문 높이에 맞춰 늘어남(≈1.65:1) → 1200×630 이미지가 거의 잘리지 않음
          wide ? "aspect-[1200/630] lg:aspect-auto lg:w-[56%]" : "aspect-[1200/630]"
        }`}
      >
        <ProjectThumbnail
          imageUrl={imageUrl ?? null}
          imageAlt={`${title} 화면`}
          title={title}
          sizes={wide ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          zoomOnHover
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-[11px] font-medium tracking-wide text-neutral-300 backdrop-blur-md">
          {category}
        </span>
      </button>

      {/* 본문 */}
      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${wide ? "lg:p-10" : ""}`}>
        <div className="flex items-start justify-between gap-4">
          <p className="pt-1 font-mono text-xs tracking-[0.2em] text-neutral-500">
            CASE {String(index + 1).padStart(2, "0")}
          </p>
          {/* AI 자동화율 배지 (값이 있을 때만) */}
          {automationRate && (
            <span
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent"
              title="AI 자동화율"
            >
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              AI 자동화 {automationRate}
            </span>
          )}
        </div>

        <h3
          className={`mt-4 font-bold leading-snug tracking-tight text-white ${
            wide ? "text-2xl sm:text-[28px]" : "text-xl sm:text-2xl"
          }`}
        >
          {title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-neutral-400">{subtitle}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="사용 기술">
          {techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-neutral-300"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
          {showLive ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} Live Demo (새 창)`}
              className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-accent hover:shadow-[0_0_28px_-6px_#00FFAA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Live Demo
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
              />
            </a>
          ) : (
            <span
              className="inline-flex flex-1 cursor-default items-center justify-center gap-2 rounded-full border border-dashed border-line px-5 py-3.5 text-sm font-medium text-neutral-500"
              title={liveRestricted ? "사내 인증이 필요한 앱입니다. 면접 시 직접 시연 가능합니다." : undefined}
            >
              {liveRestricted ? (
                <>
                  <Lock aria-hidden className="size-3.5" /> 비공개 데모 · 요청 시 시연
                </>
              ) : (
                "사내 프로젝트"
              )}
            </span>
          )}

          <button
            type="button"
            onClick={() => onOpen(study)}
            aria-haspopup="dialog"
            className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-neutral-700 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            케이스 스터디
            <Plus aria-hidden className="size-4 transition-transform duration-300 group-hover/btn:rotate-90" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
