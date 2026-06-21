import { BudgetOption, CareerOption, DestinationOption, LevelOption, LocationOption } from '../types';

export const levels: LevelOption[] = [
  { id: 'undergraduate', label: 'Undergraduate', sub: "Bachelor's degree", emoji: '1' },
  { id: 'masters', label: 'Masters', sub: "Master's degree", emoji: '2' },
  { id: 'phd', label: 'PhD', sub: 'Doctoral research', emoji: '3' },
  { id: 'diploma', label: 'Diploma', sub: 'Diploma / certificate', emoji: '4' },
];

export const careers: CareerOption[] = [
  { id: 'business', label: 'Business', gradient: ['#4f46e5', '#8b82ff'] },
  { id: 'cs', label: 'Computer Science', gradient: ['#0e9384', '#3fd9c4'] },
  { id: 'engineering', label: 'Engineering', gradient: ['#e8762c', '#f4b14a'] },
  { id: 'medicine', label: 'Medicine', gradient: ['#e0457b', '#ff8aae'] },
  { id: 'arts', label: 'Arts & Design', gradient: ['#7c3aed', '#c084fc'] },
  { id: 'law', label: 'Law', gradient: ['#1e5bb8', '#3b9be8'] },
  { id: 'undecided', label: 'Undecided', gradient: ['#6b7280', '#9aa1ad'] },
];

export const destinations: DestinationOption[] = [
  { id: 'any', label: 'Any country', sub: 'Open to anywhere' },
  { id: 'usa', label: 'USA / Canada', sub: 'North America' },
  { id: 'europe', label: 'Europe', sub: 'EU & Switzerland' },
  { id: 'uk', label: 'UK', sub: 'United Kingdom' },
  { id: 'australia', label: 'Australia', sub: 'Australia & NZ' },
  { id: 'asia', label: 'Asia', sub: 'Singapore, HK & more' },
];

export const budgets: BudgetOption[] = [
  { id: 'low', label: 'Low', sub: 'Under $15K / yr' },
  { id: 'medium', label: 'Medium', sub: '$15K – $40K / yr' },
  { id: 'high', label: 'High', sub: '$40K+ / yr' },
];

export const locations: LocationOption[] = [
  { id: 'big', label: 'Big cities', sub: 'Buzz, jobs, networking' },
  { id: 'small', label: 'Small cities', sub: 'Calm & affordable' },
  { id: 'any', label: 'No preference', sub: 'Show me everything' },
];

export const englishTests = ['IELTS', 'TOEFL', 'None'] as const;

export const stepTitles = [
  'What level are you aiming for?',
  'What do you want to study?',
  'Where do you want to study?',
  "What's your budget?",
  'Which city vibe suits you?',
  'Your academic profile',
];

export const stepSubtitles = [
  'This shapes every recommendation we make.',
  'Pick all the fields that interest you.',
  'Choose a region, or stay open.',
  'Approximate tuition per year.',
  'Where would you feel most at home?',
  'Almost done — this fine-tunes your matches.',
];
