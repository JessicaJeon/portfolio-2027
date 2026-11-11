import type { Metadata } from "next";
import "./globals.css";

const SITE_TITLE = "전지숙 | UX 엔지니어 포트폴리오";
const SITE_DESCRIPTION =
  "20년의 디자인 인사이트를 Next.js와 AI 기술로 완성하는 하이브리드 UX 엔지니어입니다.";

/**
 * OG 이미지 등 상대 경로를 절대 URL로 바꿀 기준 주소.
 * Vercel 배포 시 VERCEL_PROJECT_PRODUCTION_URL(실제 도메인)이 자동 주입되고,
 * 로컬 개발 중에는 localhost를 사용합니다.
 * 커스텀 도메인을 연결하면 NEXT_PUBLIC_SITE_URL 환경변수로 덮어쓸 수 있습니다.
 */
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,

  // 카카오톡·페이스북·링크드인·슬랙 등 공유 미리보기
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "/",
    siteName: "전지숙 포트폴리오",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/og-image.jpg", // public/images/og-image.jpg (권장 1200×630px)
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },

  // X(트위터) 공유 미리보기
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <head>
        {/* Pretendard 한글 웹폰트 */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
