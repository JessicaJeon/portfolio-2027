/**
 * 포트폴리오 데이터 — Impact Metrics + Featured Work(케이스 스터디)
 * ─────────────────────────────────────────────
 * 항목을 추가·수정하면 섹션 UI(지표 카드, 필터, 카드, 상세 모달)가 자동 반영됩니다.
 *
 * ⚠️ 이 파일은 그대로 브라우저에 전달됩니다.
 *    비밀번호·API 키·고객 정보 등 민감한 값은 절대 넣지 마세요.
 */

export interface PortfolioMetric {
  label: string;
  value: string;
  subtext: string;
}

export interface ProjectCaseStudy {
  id: string;
  category: 'AI & DX Engineering' | 'Brand & Web Ecosystem' | 'Data & Growth (GEO)';
  title: string;
  subtitle: string;
  /** (선택) AI 자동화율 배지 — 없으면 배지를 표시하지 않음 */
  automationRate?: string;
  liveUrl?: string;
  /** (선택) 로그인·접근 제한이 걸린 데모 → 링크 대신 '비공개 데모' 표시 */
  liveRestricted?: boolean;
  /** (선택) 썸네일 — public 폴더 기준 경로. 없으면 기본 그래픽 표시 */
  imageUrl?: string;
  techStack: string[];
  problem: string;
  solution: string;
  impact: string[];
}

export const CASE_CATEGORIES = [
  'AI & DX Engineering',
  'Data & Growth (GEO)',
  'Brand & Web Ecosystem',
] as const satisfies readonly ProjectCaseStudy['category'][];

export const executiveMetrics: PortfolioMetric[] = [
  {
    label: 'Managed Workstreams',
    value: '57 Tasks',
    subtext: '그룹사 디자인·마케팅·웹·AI 전 영역 총괄',
  },
  {
    label: 'Avg. AI Automation',
    value: '71%',
    subtext: '핵심 AI 프로덕트 6종 평균 자동화율 95% 달성',
  },
  {
    label: 'Productivity Leverage',
    value: '97.5h / wk',
    subtext: '약 2.4 FTE 규모의 멀티 브랜드 과업을 1인 DX 시스템으로 처리',
  },
  {
    label: 'Shipped Web Apps',
    value: '6+ Live Apps',
    subtext: 'Next.js, Vercel, Render 기반 프로덕션 앱 단독 배포',
  },
];

export const dxCaseStudies: ProjectCaseStudy[] = [
  {
    id: 'tongin-design-ai-dashboard',
    category: 'AI & DX Engineering',
    title: 'Tongin Design AI Agent Dashboard',
    subtitle: '멀티 계열사 마케팅·디자인 워크플로우 통합 오케스트레이션 대시보드',
    automationRate: '95%',
    liveUrl: 'https://tongin-design-ai-dashboard.vercel.app',
    imageUrl: '/images/tongin-ai-dashboard.png',
    techStack: ['Next.js', 'React', 'Claude API', 'Gemini API', 'Vercel'],
    problem:
      '6개 이상 계열사의 동시다발적인 콘텐츠·브랜딩 수요와 반복적인 기획·카피라이팅 병목 현상',
    solution:
      '브랜드별 페르소나가 학습된 멀티 AI 에이전트 대시보드를 단독 설계·개발하여 기획안, 원고, 숏폼 스토리보드, 제작 체크리스트를 원스톱 생성',
    impact: [
      '웹·AI·채널 부문 26개 핵심 과업의 평균 AI 자동화율 78.7% 달성',
      '기획 및 초안 작성 리드타임 대폭 단축으로 고부가가치 UX·브랜딩 집중 환경 구축',
    ],
  },
  {
    id: 'ai-move-quote-app',
    category: 'AI & DX Engineering',
    title: 'Vision AI Moving Quote & Consultation App',
    subtitle: '사진 기반 AI 이사 품목 자동 검출 및 스마트 견적 상담 웹앱',
    automationRate: '95%',
    liveUrl: 'https://tongin-move-quote.vercel.app',
    imageUrl: '/images/ai-move-quote.png',
    techStack: ['Next.js', 'Multimodal Vision AI', 'TypeScript', 'Vercel'],
    problem:
      '방문 견적 전 고객이 가구·가전 물량을 일일이 텍스트로 입력해야 하는 높은 이탈률과 상담 공수',
    solution:
      '고객이 촬영한 실내 사진만으로 이삿짐 품목과 부피를 자동 인식·분류하여 즉시 견적 상담으로 연결하는 멀티모달 웹 애플리케이션 구현',
    impact: [
      '비대면 초기 견적 산출 프로세스 95% 자동화',
      '모바일 중심의 직관적 UX로 고객 문의 전환 장벽 해소',
    ],
  },
  {
    id: 'cs-todo-automation-suite',
    category: 'AI & DX Engineering',
    title: 'AI CS & Agile Workflow Suite',
    subtitle: 'CS 고객상담 대시보드 및 팀 R&R·우선순위 관리 웹앱',
    automationRate: '95%',
    liveUrl: 'https://cs-claude-app.vercel.app',
    imageUrl: '/images/cs-workflow-suite.png',
    techStack: ['React', 'Claude API', 'Tailwind CSS', 'Vercel'],
    problem:
      '채널별로 파편화된 고객 문의 응대 지연 및 다수 프로젝트의 일정·담당자 트래킹 비효율',
    solution:
      '상태·분야별 필터링과 AI 표준 답변이 연동된 CS 대시보드 및 R&R·기한 관리 전용 웹앱을 구축해 운영 투명성 확보',
    impact: [
      'CS 분류 및 FAQ 매칭 업무 95% 자동화',
      '57개 정기·프로젝트성 과업의 실시간 상태 트래킹 체계 확립',
    ],
  },
  {
    id: 'proptech-geo-ecosystem',
    category: 'Data & Growth (GEO)',
    title: 'PropTech Map Apps & GEO Search Analytics',
    subtitle: '상권·실거래가 데이터 웹앱 및 AI 검색 가시성(AVI/SoV) 모니터링 시스템',
    automationRate: '95%',
    liveUrl: 'https://sangkwon-map.onrender.com',
    // 사내 인증(Basic Auth)이 걸린 앱 → 공개 링크 대신 '비공개 데모'로 표시
    liveRestricted: true,
    imageUrl: '/images/brand-aeo-geo.png',
    techStack: ['Public Data API', 'Render', 'Schema.org', 'Google Apps Script'],
    problem:
      '부동산·가맹 사업을 위한 직관적 입지 데이터 도구 부재 및 생성형 AI 검색 시대 대응 필요',
    solution:
      '상권 정보 지도 및 아파트 실거래가 조회 웹앱 2종을 배포하고, AI 검색 엔진 내 브랜드 점유율(SoV)을 일일 추적하는 GEO Master 시스템 구축',
    impact: [
      '데이터 기반 가맹·상업용 부동산 의사결정 지원 웹앱 2종 실무 배포',
      'Schema.org 및 GEO 일일 모니터링 자동화로 AI 검색 노출 경쟁력 확보',
    ],
  },
  {
    id: 'tongin-express-renewal',
    category: 'Brand & Web Ecosystem',
    title: 'Tongin Express Homepage Renewal',
    subtitle: '통인익스프레스 공식 홈페이지 Next.js 기반 전면 리뉴얼',
    liveUrl: 'https://tongin-express-renewal.vercel.app',
    // 프리뷰 인증(Basic Auth)이 걸린 사이트 → 공개 링크 대신 '비공개 데모'로 표시
    // 공개 오픈 후 아래 줄을 삭제하면 Live Demo 버튼이 나타납니다.
    liveRestricted: true,
    // 썸네일: public/images/tongin-express-renewal.png (1200×630) 를 넣으면 자동 표시
    imageUrl: '/images/tongin-express-renewal.png',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Vercel'],
    problem:
      '노후화된 기존 홈페이지 구조로 인한 낮은 모바일 사용성과 서비스 정보 탐색·견적 문의 동선의 비효율',
    solution:
      '기획·디자인·프론트엔드 개발을 단독 수행하여 Next.js 기반의 반응형 홈페이지로 전면 재구축하고, 서비스 소개부터 견적 문의까지 이어지는 전환 중심 UX 설계',
    impact: [
      '모바일 퍼스트 반응형 구조로 전 디바이스 일관된 브랜드 경험 제공',
      'Vercel 기반 배포 파이프라인으로 콘텐츠 업데이트 및 유지보수 리드타임 단축',
    ],
  },
  {
    id: 'multi-brand-web-renewal',
    category: 'Brand & Web Ecosystem',
    title: 'Tongin Group Multi-Brand Digital & Identity Renewal',
    subtitle: '통인익스프레스·무브제·엔딩컨시어지·통인부동산 통합 웹 및 BI 리뉴얼',
    automationRate: '70%',
    imageUrl: '/images/tongin-web-ecosystem.png',
    techStack: ['WordPress', 'Cafe24', 'Figma', 'Adobe CC', 'Premiere/After Effects'],
    problem:
      '전통 오프라인 서비스 중심의 노후화된 브랜드 접점과 계열사별 상이한 디자인 퀄리티',
    solution:
      '그룹 핵심 계열사 5개 이상의 웹 플랫폼 아키텍처를 재설계하고, 2027 캘린더·카탈로그·숏폼·카드뉴스를 아우르는 온·오프라인 통합 디자인 거버넌스 확립',
    impact: [
      '전 계열사 브랜드 톤앤매너 표준화 및 전환 중심 UX 퍼널 구축',
      'AI 영상·음원 툴(Higgsfield, Suno 등)을 결합한 차세대 콘텐츠 제작 파이프라인 정착',
    ],
  },
];
