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
 *  - liveLabel   : (선택) Live 버튼 문구. 생략하면 'Live App 보러가기'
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

  {
    id: "tongin-web-ecosystem",
    featured: false,
    category: "웹 플랫폼 · 내재화",
    title: "통인 계열사 통합 웹 생태계 구축",
    summary:
      "무브제, 통인에이치앤씨 등 분산된 4개 계열사 브랜드를 단일 Next.js 프론트엔드 환경으로 통합. Vercel·GitHub 자체 호스팅 파이프라인을 구축하여 연간 외주 유지보수 비용을 100% 방어했습니다.",
    techStack: ["Next.js", "React", "Vercel", "GitHub", "Figma"],
    imageUrl: "/images/tongin-web-ecosystem.png",
    imageAlt: "무브제 및 통인 계열사 통합 웹사이트 포트폴리오 썸네일",
    liveUrl: "https://moveje.com",
    role: "기획 · UX/UI 디자인 · 프론트엔드 개발 · 운영",
    metrics: [
      { value: "100%", label: "외주 유지보수 내재화" },
      { value: "4개", label: "계열사 웹 통합" },
      { value: "5천만 원", label: "연간 비용 방어" }
    ],
    features: [
      "파편화된 4개 계열사(통인익스프레스, 무브제, 에이치앤씨, 엔딩컨시어지) 웹 환경 통합",
      "Figma를 활용한 브랜드 아이덴티티(BI) 및 일관된 UI/UX 디자인 시스템 구축",
      "Next.js와 Vercel을 활용한 프론트엔드 자체 개발 및 CI/CD(자동 배포) 세팅",
      "외부 에이전시에 의존하던 텍스트/이미지 수정 업무를 내부에서 즉각 처리할 수 있는 구조 확립"
    ],
    details: {
      situation: "계열사별로 웹사이트가 분산되어 외부 에이전시에 의해 관리되면서, 단순한 콘텐츠 수정에도 지속적인 외주 유지보수 비용과 시간 지연이 발생하고 있었습니다.",
      task: "브랜드 일관성을 맞추고, 외부 개발사 의존 없이 내부 실무진이 즉각적으로 대응하고 운영할 수 있는 통합 웹 생태계 구축이 시급했습니다.",
      action: [
        "Figma를 이용해 4개 계열사의 브랜드 아이덴티티를 관통하는 일관된 UI/UX 가이드를 설계했습니다.",
        "Next.js와 React 기반으로 단일 프론트엔드 환경을 직접 개발하여 코드의 재사용성을 높였습니다.",
        "GitHub과 Vercel을 연동하여, 코드를 수정하면 즉시 라이브 서버에 반영되는 자동 배포 파이프라인을 세팅했습니다."
      ],
      result: [
        "웹사이트 업데이트 및 유지보수 업무를 100% 내재화하는 데 성공했습니다.",
        "수정 요청부터 반영까지 걸리는 시간을 대폭 단축하여 마케팅 민첩성을 확보했습니다.",
        "외주 에이전시에 지불되던 연간 수천만 원 단위의 유지보수 비용을 완벽하게 방어했습니다."
      ],
    },
  },
  {
    id: "brand-aeo-geo",
    featured: false,
    category: "검색 최적화 (SEO/AEO)",
    title: "브랜드 AEO/GEO 검색 최적화",
    summary:
      "대화형 AI 검색 시대(ChatGPT, Gemini 등)에 발맞춘 브랜드 데이터 구조화 전략. 검색엔진 최적화를 넘어 AI 답변 친화적 콘텐츠 구조로 개편하여 브랜드 인지도를 제고했습니다.",
    techStack: ["Schema.org", "Wikidata", "Next.js", "AEO/GEO 전략"],
    imageUrl: "/images/brand-aeo-geo.png",
    imageAlt: "AEO 및 GEO 최적화를 위한 구조화 데이터 설계 및 AI 검색 노출 썸네일",
    liveUrl: "https://docs.google.com/spreadsheets/d/1k93Xb3XA8nXgyR1hKOZXljuBPQQXVYgrlAr85xUxqBI/edit?gid=2038297653#gid=2038297653",
    liveLabel: "솔루션 시트 보기",
    role: "AEO/GEO 전략 수립 · 데이터 구조화 · 시맨틱 웹 설계",
    metrics: [
      { value: "AI 노출", label: "생성형 검색 대응" },
      { value: "구조화", label: "웹 데이터 마크업" }
    ],
    features: [
      "전통적 SEO를 넘어 대화형 검색(AEO) 및 생성형 검색(GEO) 트렌드에 맞춘 콘텐츠 재설계",
      "AI 에이전트가 쉽게 크롤링하고 이해할 수 있도록 시맨틱 웹(Semantic Web) 구조 적용",
      "Wikidata 연동 및 Schema.org 기반의 정교한 구조화 데이터 마크업 기획",
      "기업 웹 플랫폼 내 AI 인용률(Citation) 상승을 위한 정보 아키텍처 재배치"
    ],
    details: {
      situation: "검색의 패러다임이 단순 키워드 검색(SEO)에서 ChatGPT, Gemini 등을 활용한 대화형 AI 답변(AEO/GEO)으로 빠르게 이동하는 변곡점이었습니다.",
      task: "AI 챗봇들이 우리 브랜드(통인) 정보를 정확하게 학습하고 답변의 출처로 인용할 수 있도록, 웹사이트의 콘텐츠와 데이터를 AI 친화적으로 재구성해야 했습니다.",
      action: [
        "국내외 AEO/GEO 최신 전략과 AI 인용률(Citation rates) 알고리즘을 심도 있게 리서치했습니다.",
        "브랜드 웹사이트의 핵심 정보들을 AI가 명확히 인식할 수 있도록 Schema.org 기반의 구조화 데이터로 기획 및 적용했습니다.",
        "위키데이터(Wikidata) 통합 등, 생성형 검색 환경에서 브랜드 신뢰도와 가시성을 높이기 위한 다각적인 마크업 설계를 주도했습니다."
      ],
      result: [
        "단순한 시각적 웹사이트를 넘어, 다가오는 AI 검색 시대에 선제적으로 대응하는 기업 웹 생태계 기틀을 마련했습니다.",
        "검색엔진뿐만 아니라 AI 에이전트와의 상호작용을 고려한 브랜드 데이터 자산화에 기여했습니다."
      ],
    },
  },
];
