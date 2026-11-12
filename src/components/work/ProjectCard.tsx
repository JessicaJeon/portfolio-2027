"use client";

import { motion } from "framer-motion";
import type { Project } from "@/types/project";
import ProjectThumbnail from "./ProjectThumbnail";
import { ArrowUpRightIcon, PlusIcon } from "@/components/ui/icons";

type Props = {
  project: Project;
  index: number;
  onOpenDetail: (project: Project) => void;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProjectCard({ project, index, onOpenDetail }: Props) {
  const { featured, category, title, summary, techStack, imageUrl, imageAlt, liveUrl, metrics } =
    project;
  const liveLabel = project.liveLabel ?? "Live App 보러가기";

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE, delay: featured ? 0 : (index % 2) * 0.12 }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface/50 transition-colors duration-500 hover:border-white/15 ${
        featured ? "md:col-span-2 lg:flex-row" : ""
      }`}
    >
      {/* ── 상단(와이드 카드는 좌측): 썸네일 ── */}
      <div
        className={`relative overflow-hidden bg-[#0c0c0c] ${
          // 일반 카드는 썸네일 원본 비율(1200×630)과 동일하게 → 잘림 없음
          featured ? "aspect-[16/10] lg:aspect-auto lg:w-[58%] lg:min-h-[440px]" : "aspect-[1200/630]"
        }`}
      >
        <ProjectThumbnail
          imageUrl={imageUrl}
          imageAlt={imageAlt}
          title={title}
          sizes={featured ? "(min-width: 1024px) 700px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          zoomOnHover
          priority={featured}
          anchorTopLeft={featured}
        />
        {/* 하단 페이드: 이미지와 카드 본문을 자연스럽게 연결 */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-[11px] font-medium tracking-wide text-neutral-300 backdrop-blur-md">
          {category}
        </span>
        {featured && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-bold tracking-wide text-ink">
            <span className="size-1.5 rounded-full bg-ink" />
            LIVE PROJECT
          </span>
        )}
      </div>

      {/* ── 본문 ── */}
      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${featured ? "lg:p-10" : ""}`}>
        <p className="font-mono text-xs tracking-[0.2em] text-neutral-500">
          PROJECT {String(index + 1).padStart(2, "0")}
        </p>

        <h3
          className={`mt-3 font-bold tracking-tight text-white ${
            featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
          }`}
        >
          {title}
        </h3>

        <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">{summary}</p>

        {/* 핵심 성과 (와이드 카드만) */}
        {featured && metrics.length > 0 && (
          <dl className="mt-7 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line">
            {metrics.map((m) => (
              <div key={m.label} className="px-3 py-4 text-center sm:px-4">
                <dt className="sr-only">{m.label}</dt>
                <dd className="text-xl font-bold tracking-tight text-accent sm:text-2xl">
                  {m.value}
                </dd>
                <dd className="mt-1 text-[11px] leading-snug text-neutral-500 sm:text-xs">
                  {m.label}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* 기술 스택 */}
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

        {/* ── 하단 CTA ── */}
        <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} ${liveLabel} (새 창)`}
              className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-accent hover:shadow-[0_0_28px_-6px_#00FFAA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {liveLabel}
              <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </a>
          ) : (
            <span className="inline-flex flex-1 cursor-not-allowed items-center justify-center rounded-full border border-dashed border-line px-5 py-3.5 text-sm font-medium text-neutral-500">
              Live 준비 중
            </span>
          )}

          <button
            type="button"
            onClick={() => onOpenDetail(project)}
            aria-haspopup="dialog"
            className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-neutral-700 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            상세 보기
            <PlusIcon className="size-4 transition-transform duration-300 group-hover/btn:rotate-90" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
