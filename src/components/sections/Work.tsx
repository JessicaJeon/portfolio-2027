"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import type { Project } from "@/types/project";
import ProjectCard from "@/components/work/ProjectCard";
import ProjectModal from "@/components/work/ProjectModal";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Work() {
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  // featured 프로젝트를 항상 맨 앞(와이드 카드)으로
  const sorted = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));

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
          className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-accent">WORK · CORE PROJECTS</p>
            <h2
              id="work-title"
              className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-tight tracking-[-0.03em] text-white"
            >
              직접 만들고, 배포하고,
              <br className="hidden sm:block" /> 비용을 줄였습니다.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-neutral-400">
            모든 프로젝트는 <span className="text-white">문제 제기 → 기술적 해결 → 재무적 성과</span>의
            흐름으로 정리했습니다. 실제 구동되는 앱을 직접 확인해 보세요.
          </p>
        </motion.header>

        {/* 카드 그리드 */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {sorted.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onOpenDetail={setSelected} />
          ))}
        </div>
      </div>

      {/* 모달은 카드(transform 적용) 바깥에 렌더링해야 fixed 위치가 깨지지 않음 */}
      <ProjectModal project={selected} onClose={close} />
    </section>
  );
}
