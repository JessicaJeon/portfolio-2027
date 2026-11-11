"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { FileText, Mail, Phone } from "lucide-react";
import type { SVGProps } from "react";

/* ────────────────────────────────────────────
 * 연락처 — 링크·문구 수정은 여기서만 하면 됩니다.
 * ──────────────────────────────────────────── */
const CONTACT = {
  eyebrow: "CONTACT",
  headline: ["새로운 비즈니스 가치를", "함께 만들어갈 준비가 되었습니다."],
  resumeUrl: "/resume.pdf",
  email: "gs2637@nate.com",
  phone: "010-2950-2637",
  linkedinUrl: "https://www.linkedin.com/in/jisuk-jeon-661b96222/",
};

const EASE = [0.22, 1, 0.36, 1] as const;

/** Lucide 1.x에서 브랜드 아이콘이 제거되어, 동일한 라인 스타일로 직접 그린 LinkedIn 아이콘 */
function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const btnBase =
  "group inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold transition-all duration-300 ease-out hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:w-auto sm:text-base";

export default function Contact() {
  const reduce = useReducedMotion();

  const group: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14 } },
  };
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate scroll-mt-16 overflow-hidden bg-ink px-6 py-32 sm:py-44"
    >
      {/* 배경: 중앙 글로우 + 은은한 그리드 */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 size-[min(760px,100vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.07] blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse 60% 55% at 50% 50%, #000 20%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 60% 55% at 50% 50%, #000 20%, transparent 100%)",
          }}
        />
      </div>

      <motion.div
        variants={group}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <motion.p
          variants={fadeUp}
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.3em] text-accent"
        >
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
          </span>
          {CONTACT.eyebrow}
        </motion.p>

        <motion.h2
          variants={fadeUp}
          id="contact-title"
          className="mt-6 text-[clamp(1.875rem,5vw,3.5rem)] font-bold leading-[1.25] tracking-[-0.03em] text-zinc-100"
        >
          {CONTACT.headline[0]}
          <br />
          {CONTACT.headline[1]}
        </motion.h2>

        {/* 버튼 3개 */}
        <motion.div
          variants={fadeUp}
          className="mt-14 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
        >
          {/* Primary: 이력서 — 흰 배경 → 호버 시 형광 그린 */}
          <a
            href={CONTACT.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnBase} bg-white text-ink hover:bg-accent hover:shadow-[0_0_36px_-6px_#00FFAA]`}
          >
            <FileText className="size-[18px]" strokeWidth={2} aria-hidden />
            이력서 다운로드
          </a>

          {/* Secondary: 이메일 — 테두리 → 호버 시 색상 반전(흰 배경) */}
          <a
            href={`mailto:${CONTACT.email}`}
            className={`${btnBase} border border-zinc-700 text-zinc-100 hover:border-zinc-100 hover:bg-zinc-100 hover:text-ink`}
          >
            <Mail className="size-[18px]" strokeWidth={2} aria-hidden />
            이메일 보내기
          </a>

          {/* Secondary: LinkedIn */}
          <a
            href={CONTACT.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnBase} border border-zinc-700 text-zinc-100 hover:border-zinc-100 hover:bg-zinc-100 hover:text-ink`}
          >
            <LinkedinIcon className="size-[18px]" />
            LinkedIn 프로필
          </a>
        </motion.div>

        {/* 직접 연락처 (텍스트) */}
        <motion.dl
          variants={fadeUp}
          className="mt-12 flex flex-col items-center gap-3 text-sm text-zinc-500 sm:flex-row sm:gap-8"
        >
          <div className="flex items-center gap-2">
            <dt className="sr-only">이메일</dt>
            <Mail className="size-4 text-zinc-600" aria-hidden />
            <dd>
              <a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-accent">
                {CONTACT.email}
              </a>
            </dd>
          </div>
          <span aria-hidden className="hidden h-3 w-px bg-zinc-800 sm:block" />
          <div className="flex items-center gap-2">
            <dt className="sr-only">전화번호</dt>
            <Phone className="size-4 text-zinc-600" aria-hidden />
            <dd>
              <a
                href={`tel:${CONTACT.phone.replace(/-/g, "")}`}
                className="transition-colors hover:text-accent"
              >
                {CONTACT.phone}
              </a>
            </dd>
          </div>
        </motion.dl>
      </motion.div>
    </section>
  );
}
