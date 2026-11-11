"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

/* ────────────────────────────────────────────
 * 콘텐츠 — 카피 수정은 여기서만 하면 됩니다.
 * ──────────────────────────────────────────── */
const HERO = {
  eyebrow: "UX ENGINEER · DESIGN × NEXT.JS × AI",
  headline: {
    line1: "디자인으로 문제를 정의하고,",
    // line2는 강조 구간(highlight)을 포함
    line2Before: "기술",
    highlight: "(Next.js & AI)",
    line2After: "로 비즈니스 비용을 절감합니다.",
  },
  sub: {
    before: "20년의 브랜드 인사이트를 코드로 번역하는 UX 엔지니어, ",
    name: "전지숙",
    after: "입니다.",
  },
  ctaPrimary: { label: "이력서 및 경력기술서 다운로드" }, // 링크: public/resume.pdf
  ctaSecondary: { label: "프로젝트 보기", href: "#work" },
};

/* ────────────────────────────────────────────
 * 애니메이션 — 부모가 자식들을 순차(stagger) 페이드인
 * ──────────────────────────────────────────── */
const EASE = [0.22, 1, 0.36, 1] as const; // easeOutQuint 계열: 고급스럽게 감속

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.18, delayChildren: 0.2 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE },
  },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();

  // 모션 최소화 설정 사용자에게는 움직임 없이 페이드만 적용
  const item: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4 } } }
    : fadeUp;

  return (
    <section
      id="home"
      aria-label="소개"
      className="relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-ink px-6"
    >
      <BackgroundDecor />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto flex max-w-6xl flex-col items-center text-center"
      >
        {/* Eyebrow */}
        <motion.p
          variants={item}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 text-[11px] font-medium tracking-[0.2em] text-neutral-400 backdrop-blur sm:text-xs"
        >
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
          </span>
          {HERO.eyebrow}
        </motion.p>

        {/* 핵심 카피 */}
        <h1 className="text-[clamp(1.875rem,4.4vw,3.5rem)] font-bold leading-[1.2] tracking-[-0.03em] text-white">
          <motion.span variants={item} className="block">
            {HERO.headline.line1}
          </motion.span>
          <motion.span variants={item} className="block">
            {HERO.headline.line2Before}
            <span className="bg-gradient-to-r from-accent to-emerald-300 bg-clip-text text-transparent">
              {HERO.headline.highlight}
            </span>
            {HERO.headline.line2After}
          </motion.span>
        </h1>

        {/* 서브 카피 */}
        <motion.p
          variants={item}
          className="mt-8 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg md:text-xl"
        >
          {HERO.sub.before}
          <strong className="font-semibold text-white">{HERO.sub.name}</strong>
          {HERO.sub.after}
        </motion.p>

        {/* CTA 버튼 */}
        <motion.div
          variants={item}
          className="mt-12 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
        >
          {/* Primary: 흰 버튼 → 호버 시 형광 그린 + 글로우 */}
          <a
            href="/resume.pdf"
            download
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-ink transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-accent hover:shadow-[0_0_32px_-4px_#00FFAA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:w-auto sm:text-base"
          >
            <DownloadIcon className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            {HERO.ctaPrimary.label}
          </a>

          {/* Secondary: 아웃라인 → 호버 시 형광 그린 테두리/텍스트 */}
          <a
            href={HERO.ctaSecondary.href}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-neutral-700 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-[0_0_24px_-8px_#00FFAA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:w-auto sm:text-base"
          >
            {HERO.ctaSecondary.label}
            <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </motion.div>

      <ScrollIndicator reduceMotion={!!reduceMotion} />
    </section>
  );
}

/* ────────────────────────────────────────────
 * 보조 요소
 * ──────────────────────────────────────────── */

/** 은은한 그리드 + 포인트 컬러 글로우 (텍스트 가독성을 해치지 않는 수준) */
function BackgroundDecor() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {/* 그리드 */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, #000 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 45%, #000 30%, transparent 100%)",
        }}
      />
      {/* 글로우 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: EASE }}
        className="absolute left-1/2 top-1/2 size-[min(720px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]"
      />
    </div>
  );
}

function ScrollIndicator({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <motion.a
      href="#about"
      aria-label="다음 섹션으로 스크롤"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.6, duration: 0.8 }}
      className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.3em] text-neutral-500 transition-colors hover:text-accent"
    >
      SCROLL
      <span className="flex h-9 w-5 justify-center rounded-full border border-current pt-1.5">
        <motion.span
          className="block h-1.5 w-1 rounded-full bg-current"
          animate={reduceMotion ? undefined : { y: [0, 10, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </span>
    </motion.a>
  );
}

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 3v12m0 0-5-5m5 5 5-5M5 21h14" />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12h14m0 0-6-6m6 6-6 6" />
    </svg>
  );
}
