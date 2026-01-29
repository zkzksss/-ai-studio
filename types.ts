export enum AppTab {
  MainHall = 'MainHall',
  Offering = 'Offering',
  Temple = 'Temple',
  Rebirth = 'Rebirth',
  Sutras = 'Sutras',
}

export type Language = 'zh' | 'en';

export interface GameState {
  merit: number;
  lifetimeMerit: number;
  karma: number;
  multiplier: number;
  level: number;
}

export interface GameContextType extends GameState {
  addMerit: (amount: number) => void;
  spendMerit: (amount: number) => boolean;
  setTab: (tab: AppTab) => void;
  activeTab: AppTab;
  language: Language;
  setLanguage: (lang: Language) => void;
}
