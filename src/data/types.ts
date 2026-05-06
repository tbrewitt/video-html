export type SceneId =
  | 'hook'
  | 'premise'
  | 'mechanicOne'
  | 'mechanicTwo'
  | 'mechanicThree'
  | 'summary'
  | 'endCard';

export type SceneWindow = {start: number; duration: number};

export type CaseSection = {
  id: string;
  title: string;
  label: string;
  headline: string;
  captionA: string;
  captionB?: string;
};

export type CookieBannerCase = {
  title: string;
  hook: string;
  endThesis: string;
  sections: [CaseSection, CaseSection, CaseSection];
  timing: Record<SceneId, SceneWindow>;
};

