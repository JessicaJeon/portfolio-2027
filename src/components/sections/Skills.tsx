"use client";

import { Fragment } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Bot, ChevronDown, ChevronRight, CodeXml, Palette, Rocket, type LucideIcon } from "lucide-react";

/* ────────────────────────────────────────────
 * 파이프라인 데이터 — 단계·태그 수정은 여기서만 하면 됩니다.
 * ──────────────────────────────────────────── */
type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
};

const STEPS: Step[] = [
  {
    icon: Palette,
    title: "UX/UI Design",
    description: "브랜드 경험 및 인터페이스 설계",
    tags: ["Figma", "Photoshop", "Illustrator"],
  },
  {
    icon: CodeXml,
    title: "Frontend Dev",
    description: "반응형 컴포넌트 및 로직 구현",
    tags: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    icon: Bot,
    title: "AI Integration",
    description: "프롬프트 엔지니어링 및 자동화",
    tags: ["Claude API", "Gemini API"],
  },
  {
    icon: Rocket,
    title: "Deploy & Optimize",
    description: "Vercel 배포 및 검색 최적화",
    tags: ["Vercel", "GitHub", "AEO"],
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Skills() {
  const reduce = !!useReducedMotion();

  /* 카드 → 연결선 → 카드 … 순서로 챡-챡-챡 등장 */
  const pipeline: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
  };

  const card: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 36, scale: reduce ? 1 : 0.96 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
  };

  const header: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative scroll-mt-16 overflow-hidden bg-zinc-950 px-6 py-28 sm:py-36"
    >
      {/* 섹션 경계 라인 + 은은한 글로우 */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[420px] w-[min(1100px,120vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.04] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* 섹션 헤더 */}
        <motion.header
          variants={header}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-accent">SKILLS &amp; WORKFLOW</p>
            <h2
              id="skills-title"
              className="mt-4 text-[clamp(1.875rem,4vw,3rem)] font-bold leading-tight tracking-[-0.03em] text-white"
            >
              디자인부터 배포까지,
              <br className="hidden sm:block" /> 하나의 파이프라인
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-neutral-400">
            기획·디자인·개발·AI·배포를 <span className="text-white">한 사람이 끊김 없이</span> 연결합니다.
            단계 사이의 커뮤니케이션 비용과 외주 비용이 사라집니다.
          </p>
        </motion.header>

        {/* 파이프라인 */}
        <motion.ol
          variants={pipeline}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          aria-label="업무 파이프라인 4단계"
          className="flex flex-col items-stretch lg:flex-row"
        >
          {STEPS.map((step, i) => (
            <Fragment key={step.title}>
              <motion.li variants={card} className="flex lg:flex-1">
                <StepCard step={step} index={i} />
              </motion.li>
              {i < STEPS.length - 1 && <Connector reduce={reduce} />}
            </Fragment>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────
 * 단계 카드
 * ──────────────────────────────────────────── */
function StepCard({ step, index }: { step: Step; index: number }) {
  const Icon = step.icon;
  const isLast = index === STEPS.length - 1;

  return (
    <div className="group relative flex w-full flex-col rounded-2xl border border-line bg-surface/60 p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-accent/40 hover:bg-surface hover:shadow-[0_24px_48px_-24px_rgba(0,255,170,0.35)] sm:p-7">
      {/* 상단: 단계 번호 + 아이콘 */}
      <div className="flex items-start justify-between">
        <div className="flex size-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent transition-all duration-500 group-hover:scale-110 group-hover:border-accent/50 group-hover:bg-accent group-hover:text-ink">
          <Icon className="size-[22px]" strokeWidth={1.75} aria-hidden />
        </div>
        <span className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 transition-colors group-hover:text-accent">
          STEP {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* 제목 + 설명 */}
      <h3 className="mt-6 text-xl font-bold tracking-tight text-white">{step.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-neutral-400">{step.description}</p>

      {/* 기술 태그 */}
      <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label={`${step.title} 사용 기술`}>
        {step.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-zinc-700/80 bg-zinc-800/60 px-3 py-1 text-xs font-medium text-zinc-200 transition-colors duration-300 group-hover:border-zinc-600"
          >
            {tag}
          </li>
        ))}
      </ul>

      {/* 하단 진행 바: 단계가 진행될수록 채워짐 */}
      <div aria-hidden className="mt-6 h-0.5 w-full overflow-hidden rounded-full bg-zinc-800">
        <div
          className={`h-full rounded-full ${isLast ? "bg-accent" : "bg-accent/60"}`}
          style={{ width: `${((index + 1) / STEPS.length) * 100}%` }}
        />
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────
 * 연결선 — PC: 가로 화살표 / 모바일: 세로 화살표
 * 선이 그려지듯 나타나고, 빛 점이 흐르며 '데이터가 이어지는' 느낌을 줍니다.
 * ──────────────────────────────────────────── */
function Connector({ reduce }: { reduce: boolean }) {
  const draw: Variants = {
    hidden: { opacity: 0, scale: reduce ? 1 : 0 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: EASE } },
  };

  return (
    <motion.li
      variants={draw}
      aria-hidden
      className="relative flex h-12 shrink-0 items-center justify-center origin-top lg:h-auto lg:w-12 lg:origin-left"
    >
      {/* 선 */}
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-zinc-700 via-accent/50 to-zinc-700 lg:left-0 lg:top-1/2 lg:h-px lg:w-full lg:-translate-y-1/2 lg:translate-x-0 lg:bg-gradient-to-r" />

      {/* 흐르는 빛 점 */}
      {!reduce && (
        <>
          <motion.span
            className="absolute left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(0,255,170,0.6)] lg:hidden"
            initial={{ top: "0%", opacity: 0 }}
            animate={{ top: ["0%", "100%"], opacity: [0, 1, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
          <motion.span
            className="absolute top-1/2 hidden size-1.5 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(0,255,170,0.6)] lg:block"
            initial={{ left: "0%", opacity: 0 }}
            animate={{ left: ["0%", "100%"], opacity: [0, 1, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        </>
      )}

      {/* 화살표 */}
      <span className="relative flex size-7 items-center justify-center rounded-full border border-zinc-700 bg-zinc-950 text-accent">
        <ChevronDown className="size-4 lg:hidden" strokeWidth={2.25} />
        <ChevronRight className="hidden size-4 lg:block" strokeWidth={2.25} />
      </span>
    </motion.li>
  );
}
