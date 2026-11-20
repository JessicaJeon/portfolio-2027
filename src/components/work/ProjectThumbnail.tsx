"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  imageUrl: string | null;
  imageAlt: string;
  title: string;
  sizes: string;
  /** true면 부모 .group 호버 시 이미지 확대 */
  zoomOnHover?: boolean;
  priority?: boolean;
  /** true면 좌상단 기준으로 크롭, 기본은 상단 가운데 기준 (화면 캡처의 헤더가 보이도록) */
  anchorTopLeft?: boolean;
};

/**
 * 썸네일 — 이미지가 없거나(null) 파일을 불러오지 못하면 브랜드 톤의 기본 그래픽을 보여줍니다.
 * 부모 요소는 position: relative + 고정 비율(aspect)이어야 합니다.
 */
export default function ProjectThumbnail({
  imageUrl,
  imageAlt,
  title,
  sizes,
  zoomOnHover = false,
  priority = false,
  anchorTopLeft = false,
}: Props) {
  // public 폴더에 아직 파일이 없을 때(404) 깨진 이미지 대신 기본 그래픽으로 전환
  const [failed, setFailed] = useState(false);

  const zoom = zoomOnHover
    ? "transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
    : "";

  if (imageUrl && !failed) {
    return (
      <Image
        src={imageUrl}
        alt={imageAlt || title}
        fill
        sizes={sizes}
        priority={priority}
        onError={() => setFailed(true)}
        className={`object-cover ${anchorTopLeft ? "object-left-top" : "object-top"} ${zoom}`}
      />
    );
  }

  // Fallback: 이미지 준비 전 플레이스홀더
  return (
    <div
      role="img"
      aria-label={`${title} 썸네일 준비 중`}
      className={`absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_30%_20%,rgba(0,255,170,0.16),transparent_60%),linear-gradient(135deg,#1c1c1c,#121212)] ${zoom}`}
    >
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <span className="relative px-6 text-center text-lg font-semibold tracking-tight text-white/25">
        {title}
      </span>
    </div>
  );
}
