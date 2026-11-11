"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";

/* ────────────────────────────────────────────
 * 콘텐츠 — 문구·이미지 교체는 여기서만 하면 됩니다.
 * ──────────────────────────────────────────── */
const ABOUT = {
  eyebrow: "ABOUT ME",
  title: "비즈니스 가치를 코드로 구현합니다",
  image: {
    src: "/profile.jpg", // public/profile.jpg
    alt: "전지숙 프로필 사진",
  },
  paragraphs: [
    "좋은 디자인은 예쁜 화면을 넘어 비즈니스의 비용을 아끼고 효율을 높여야 한다고 믿습니다. 20년간 시각 디자인과 브랜드 디렉팅을 수행하며 쌓은 직관에, Next.js 프론트엔드 생태계와 Claude/Gemini AI API 기술을 더했습니다.",
    "저는 외주 개발사에 의존하지 않고 자체적인 웹 플랫폼과 사내 AI 에이전트를 직접 구축하며 회사의 막대한 비용 지출을 방어하는 디지털 전환(DX)의 실무 리더입니다.",
  ],
  badges: ["UI/UX 20년+", "외주 내재화 100%", "AI 에이전트 자체 구축"],
};

/* ────────────────────────────────────────────
 * 애니메이션 — 화면에 들어오면 이미지는 좌측에서, 텍스트는 순차적으로 페이드인
 * ──────────────────────────────────────────── */
const EASE = [0.22, 1, 0.36, 1] as const;

export default function About() {
  const reduce = useReducedMotion();

  const fromLeft: Variants = {
    hidden: { opacity: 0, x: reduce ? 0 : -40 },
    show: { opacity: 1, x: 0, transition: { duration: 1, ease: EASE } },
  };

  const textGroup: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
  };

  const badgePop: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 12, scale: reduce ? 1 : 0.96 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
  };

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative scroll-mt-16 overflow-hidden bg-zinc-950 px-6 py-28 sm:py-36"
    >
      {/* 섹션 경계 라인 */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent"
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto flex max-w-6xl flex-col items-center gap-14 lg:flex-row lg:items-center lg:gap-20"
      >
        {/* ── 좌측: 프로필 이미지 ── */}
        <motion.div variants={fromLeft} className="w-full max-w-md shrink-0 lg:w-[42%] lg:max-w-none">
          <div className="relative">
            {/* 포인트 컬러 오프셋 프레임 */}
            <div
              aria-hidden
              className="absolute -bottom-4 -right-4 hidden size-full rounded-2xl border border-accent/30 sm:block"
            />
            <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
              <Image
                src={ABOUT.image.src}
                alt={ABOUT.image.alt}
                fill
                sizes="(min-width: 1024px) 460px, (min-width: 640px) 448px, 100vw"
                className="object-cover grayscale-[35%] transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />

              {/* 이미지 하단 캡션 */}
              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold text-white">전지숙</p>
                  <p className="text-xs tracking-wide text-zinc-400">UX Engineer · Design Director</p>
                </div>
                <span className="rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[10px] tracking-widest text-accent backdrop-blur-md">
                  DX LEADER
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── 우측: 텍스트 & 배지 ── */}
        <motion.div variants={textGroup} className="w-full lg:flex-1">
          <motion.p variants={fadeUp} className="font-mono text-xs tracking-[0.3em] text-accent">
            {ABOUT.eyebrow}
          </motion.p>

          <motion.h2
            variants={fadeUp}
            id="about-title"
            className="mt-4 text-[clamp(1.875rem,4vw,3rem)] font-bold leading-tight tracking-[-0.03em] text-white"
          >
            {ABOUT.title}
          </motion.h2>

          <div className="mt-8 space-y-5">
            {ABOUT.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                className={`text-base leading-[1.85] sm:text-lg ${i === ABOUT.paragraphs.length - 1 ? "text-zinc-200" : "text-zinc-400"}`}
              >
                {p}
              </motion.p>
            ))}
          </div>

          {/* 성과 배지 */}
          <motion.ul
            variants={textGroup}
            aria-label="핵심 성과"
            className="mt-10 flex flex-wrap gap-3"
          >
            {ABOUT.badges.map((badge) => (
              <motion.li
                key={badge}
                variants={badgePop}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-700/80 bg-zinc-800/70 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors duration-300 hover:border-accent/60 hover:text-white"
              >
                <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                {badge}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
