export type Metric = { value: string; label: string };

export type ProjectDetails = {
  situation: string;
  task: string;
  action: string[];
  result: string[];
};

export type Project = {
  id: string;
  featured: boolean;
  category: string;
  title: string;
  summary: string;
  techStack: string[];
  imageUrl: string | null;
  imageAlt: string;
  liveUrl: string | null;
  /** Live 버튼 문구 (생략 시 "Live App 보러가기") */
  liveLabel?: string;
  role: string;
  metrics: Metric[];
  features: string[];
  details: ProjectDetails;
};
