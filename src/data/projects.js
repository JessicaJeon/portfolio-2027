/**
 * Work 섹션 프로젝트 데이터
 * ─────────────────────────────────────────────
 * 새 프로젝트를 추가할 때는 아래 배열에 객체 하나만 추가하면
 * 카드와 상세 모달이 자동으로 생성됩니다. (코드 수정 불필요)
 *
 * 필드 설명
 *  - id          : 고유 키 (영문, 하이픈)
 *  - featured    : true면 섹션 상단에 와이드 카드로 크게 노출
 *  - category    : 썸네일 좌상단 라벨
 *  - title       : 프로젝트명
 *  - summary     : 카드에 보이는 2~3줄 비즈니스 요약
 *  - techStack   : 기술 태그 배열
 *  - imageUrl    : 썸네일 (public 폴더 기준 경로). null이면 기본 그래픽 표시
 *  - imageAlt    : 이미지 대체 텍스트 (접근성)
 *  - liveUrl     : 실제 구동 URL. null이면 'Live 준비 중'으로 표시
 *  - role        : 담당 역할
 *  - metrics     : 핵심 성과 수치 [{ value, label }]
 *  - features    : 주요 기능 목록 (모달)
 *  - details     : STAR 기법 상세 (모달)
 *      situation : 배경 (string)
 *      task      : 과제 (string)
 *      action    : 행동 (string[])
 *      result    : 결과 (string[])
 */

/** @type {import("@/types/project").Project[]} */
export const projects = [
  {
    id: "tongin-ai-dashboard",
    featured: true,
    category: "AI · 업무 자동화",
    title: "통인 디자인 AI Agent 대시보드",
    summary:
      "Claude 및 Gemini API를 연동한 사내 마케팅/디자인 전용 AI 업무 자동화 플랫폼. 콘텐츠 제작 파이프라인 구축을 통한 리소스 최적화 및 외주 비용 절감.",
    techStack: ["Next.js", "React", "Vercel", "Claude API", "Gemini API"],
    imageUrl: "/images/tongin-ai-dashboard.png",
    imageAlt: "통인 디자인 AI 에이전트 대시보드 메인 화면 — 오케스트레이터 입력창과 자동화 과제 현황 카드",
    liveUrl: "https://tongin-design-ai-dashboard.vercel.app",
    role: "기획 · UX/UI 디자인 · 프론트엔드 개발 · 배포",
    metrics: [
      { value: "70%", label: "실무 작업 시간 단축" },
      { value: "0%", label: "외부 에이전시 의존도" },
      { value: "13개", label: "자동화 과제 통합 관리" },
    ],
    features: [
      "오케스트레이터: 할 일을 줄 단위로 입력하면 담당 AI 에이전트에게 자동 분배·실행",
      "업무자동화 13개 과제의 현황·근거·다음 실행을 한 화면에서 관리하는 대시보드",
      "작업 흐름, 담당자 R&R, 추진 일정, 상세 업무 32건을 탭으로 구조화",
      "사내 뉴스레터 '통인 위클리' 제작 워크플로 내장",
      "보고서 인쇄 및 데이터 백업 내보내기로 경영 보고까지 원스톱 처리",
    ],
    details: {
      situation:
        "4개 계열사의 브랜딩과 마케팅 콘텐츠(숏폼, 카드뉴스, 블로그 원고 등) 수요가 급증하면서 내부 디자인 리소스에 병목 현상이 발생했습니다.",
      task:
        "추가 인력 채용이나 외주 비용 지출 없이, 기존 실무자의 작업 시간을 단축할 수 있는 자동화된 콘텐츠 생성 파이프라인 구축이 필요했습니다.",
      action: [
        "Next.js와 Vercel 환경을 활용해 웹 기반 대시보드의 UI/UX를 직접 설계하고 프론트엔드를 개발했습니다.",
        "Claude 및 Gemini API를 연동해 브랜드 톤앤매너에 맞는 마케팅 프롬프트를 자동화하고 결과물을 도출하는 시스템을 세팅했습니다.",
        "흩어져 있던 13개 자동화 과제와 32건의 상세 업무를 하나의 대시보드로 통합해, 담당자·일정·근거를 한눈에 관리하도록 정보 구조를 설계했습니다.",
        "GitHub–Vercel 연동으로 자동 배포 환경을 구성해 외부 개발사 없이 직접 운영·개선할 수 있도록 했습니다.",
      ],
      result: [
        "외부 에이전시 의존도를 0%로 유지하며 자체 AI 시스템으로 콘텐츠 수요를 소화했습니다.",
        "반복 업무 자동화로 실무 작업 시간을 약 70% 단축했습니다.",
        "연간 수천만 원 단위의 잠재적 외주 비용을 방어했습니다.",
      ],
    },
  },

  // ─────────────────────────────────────────────
  // TODO: 아래 두 프로젝트는 기획서 초안 기준입니다.
  //       실제 수치·이미지·상세 내용으로 교체해 주세요.
  // ─────────────────────────────────────────────
  {
    id: "tongin-web-ecosystem",
    featured: false,
    category: "웹 플랫폼 · 내재화",
    title: "통인 계열사 통합 웹 생태계 구축",
    summary:
      "분산된 계열사 브랜드(무브제 등)를 단일 Next.js 프론트엔드 환경으로 통합. Vercel·GitHub 자체 호스팅으로 외주 유지보수비 방어.",
    techStack: ["Next.js", "Vercel", "GitHub", "Figma"],
    imageUrl: null,
    imageAlt: "",
    liveUrl: "https://moveje.com",
    role: "기획 · 디자인 · 프론트엔드 개발 · 운영",
    metrics: [{ value: "100%", label: "외주 내재화" }],
    features: [],
    details: {
      situation: "계열사별로 웹사이트가 분산 운영되며 외주 유지보수 비용이 지속적으로 발생했습니다.",
      task: "외부 개발사 의존 없이 직접 운영 가능한 통합 웹 환경이 필요했습니다.",
      action: ["Next.js 기반 단일 프론트엔드 환경 설계", "GitHub–Vercel 자동 배포 파이프라인 구축"],
      result: ["외주 유지보수 100% 내재화"],
    },
  },
  {
    id: "brand-aeo-geo",
    featured: false,
    category: "검색 최적화",
    title: "브랜드 AEO/GEO 검색 최적화",
    summary:
      "대화형 AI 검색 시대에 맞춘 브랜드 데이터 구조화. ChatGPT·Gemini 등 생성형 검색 환경에서의 브랜드 인지도 제고.",
    techStack: ["Schema.org", "Next.js", "AEO/GEO"],
    imageUrl: null,
    imageAlt: "",
    liveUrl: null,
    role: "전략 수립 · 데이터 구조화",
    metrics: [],
    features: [],
    details: {
      situation: "검색 패러다임이 키워드 검색에서 대화형 AI 답변으로 이동하고 있었습니다.",
      task: "AI가 브랜드 정보를 정확히 인용하도록 콘텐츠와 데이터를 재구성해야 했습니다.",
      action: ["구조화 데이터(Schema.org) 설계 및 적용", "AI 답변 친화적 콘텐츠 구조 재편"],
      result: ["생성형 검색 환경 대응 체계 마련"],
    },
  },
];
