import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "전지숙 | UX Engineer Portfolio",
  description:
    "디자인으로 문제를 정의하고, 기술(Next.js & AI)로 비즈니스 비용을 절감합니다. 20년의 브랜드 인사이트를 코드로 번역하는 UX 엔지니어 전지숙의 포트폴리오.",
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
