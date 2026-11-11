"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* ────────────────────────────────────────────
 * 메뉴 — id는 각 섹션 최상위 태그의 id와 일치해야 합니다.
 * ──────────────────────────────────────────── */
const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

/** 섹션으로 부드럽게 스크롤 (섹션의 scroll-mt로 헤더 높이만큼 보정) */
function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", id === "home" ? window.location.pathname : `#${id}`);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  // 스크롤 시 유리 질감 강화
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 스크롤 스파이: 현재 보고 있는 섹션의 메뉴를 하이라이트
  useEffect(() => {
    const sections = ["home", ...NAV_ITEMS.map((n) => n.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      // 화면 상단 40% 지점을 지나는 섹션을 활성으로 판단
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // 모바일 메뉴: ESC로 닫기 + PC 너비로 바뀌면 자동 닫기
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const handleNav = useCallback((e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToSection(id);
  }, []);

  const glass = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* 유리 질감 배경 레이어 */}
      <div
        aria-hidden
        className={`absolute inset-0 border-b backdrop-blur-xl backdrop-saturate-150 transition-all duration-500 ${
          glass ? "border-white/[0.06] bg-ink/70" : "border-transparent bg-ink/20"
        }`}
      />

      <nav
        aria-label="주요 메뉴"
        className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        {/* 로고 */}
        <a
          href="#home"
          onClick={(e) => handleNav(e, "home")}
          className="group flex items-baseline gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span className="text-lg font-bold tracking-tight text-white">전지숙</span>
          <span className="font-mono text-[10px] tracking-[0.25em] text-neutral-500 transition-colors group-hover:text-accent">
            UX ENGINEER
          </span>
        </a>

        {/* PC 메뉴 */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNav(e, item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative isolate rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent ${
                    isActive ? "text-white" : "text-neutral-400"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* 모바일 햄버거 버튼 */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          className="relative -mr-2 flex size-10 items-center justify-center rounded-full text-white transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent md:hidden"
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-5 rounded-full bg-current transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </nav>

      {/* 모바일 드롭다운 메뉴 */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              id="mobile-menu"
              key="menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="relative overflow-hidden border-b border-white/[0.06] bg-ink/90 backdrop-blur-xl md:hidden"
            >
              <ul className="px-6 pb-6 pt-2">
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.3, ease: EASE }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNav(e, item.id)}
                      aria-current={active === item.id ? "true" : undefined}
                      className={`flex items-center justify-between border-b border-white/[0.06] py-4 text-lg font-medium transition-colors hover:text-accent ${
                        active === item.id ? "text-accent" : "text-white"
                      }`}
                    >
                      {item.label}
                      <span className="font-mono text-xs text-neutral-600">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* 메뉴 바깥 영역 클릭 시 닫기 */}
            <motion.button
              key="scrim"
              type="button"
              aria-label="메뉴 닫기"
              tabIndex={-1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 top-16 -z-10 cursor-default bg-black/50 md:hidden"
            />
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
