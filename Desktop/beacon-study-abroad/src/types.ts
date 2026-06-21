export type Region = 'usa' | 'europe' | 'uk' | 'asia' | 'australia';
export type BudgetTier = 'low' | 'medium' | 'high';
export type StudyLevel = 'undergraduate' | 'masters' | 'phd' | 'diploma';
export type CityVibe = 'big' | 'small' | 'any';
export type EnglishTest = 'IELTS' | 'TOEFL' | 'None';

export interface University {
  id: string;
  name: string;
  city: string;
  country: string;
  region: Region;
  match: number;
  tuition: string;
  budget: BudgetTier;
  rating: string;
  scholarship: boolean;
  gradient: [string, string];
  blurb: string;
  programs: string[];
  requirements: string[];
  why: string;
}

export interface Course {
  id: string;
  name: string;
  uni: string;
  uniId: string;
  level: string;
  tuition: string;
  duration: string;
  entry: string;
  career: string;
  scholarship: string;
  gradient: [string, string];
}

export interface LevelOption {
  id: StudyLevel;
  label: string;
  sub: string;
  emoji: string;
}

export interface CareerOption {
  id: string;
  label: string;
  gradient: [string, string];
}

export interface DestinationOption {
  id: 'any' | Region;
  label: string;
  sub: string;
}

export interface BudgetOption {
  id: BudgetTier;
  label: string;
  sub: string;
}

export interface LocationOption {
  id: CityVibe;
  label: string;
  sub: string;
}

export interface UserProfile {
  level: StudyLevel;
  interests: string[];
  destination: DestinationOption['id'];
  budget: BudgetTier;
  scholarship: boolean;
  location: CityVibe;
  gpa: number;
  english: EnglishTest;
}

export interface ChatMessage {
  id: string;
  role: 'ai' | 'me';
  text: string;
}
