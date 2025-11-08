import { Rank } from './types';

export const DESIGNER_NAME = "Designed by MUHAMMAD AWAIS";

// New Bonus calculation constants based on user request
export const STITCH_THRESHOLD_1 = 300000;
export const STITCH_THRESHOLD_2 = 550000;
export const BASE_BONUS = 100;
export const BONUS_RATE_TIER_1 = 2; // per 1000 stitches
export const BONUS_RATE_TIER_2 = 6; // per 1000 stitches


export const RANKS: Rank[] = [Rank.Operator, Rank.Master, Rank.Helper];

// App Themes
export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  success: string;
  danger: string;
  warning: string;
  'content-light': string;
  'content-dark': string;
  'background-light': string;
  'background-dark': string;
}

export interface Theme {
  name: string;
  displayName: string;
  colors: ThemeColors;
}

export const themes: Theme[] = [
  {
    name: 'indigo',
    displayName: 'Indigo',
    colors: {
      primary: '#4f46e5',
      secondary: '#64748b',
      accent: '#0ea5e9',
      success: '#22c55e',
      danger: '#ef4444',
      warning: '#f59e0b',
      'content-light': '#ffffff',
      'content-dark': '#1f2937',
      'background-light': '#f9fafb',
      'background-dark': '#111827',
    },
  },
  {
    name: 'forest',
    displayName: 'Forest',
    colors: {
      primary: '#16a34a',
      secondary: '#78716c',
      accent: '#ca8a04',
      success: '#22c55e',
      danger: '#ef4444',
      warning: '#f59e0b',
      'content-light': '#ffffff',
      'content-dark': '#292524',
      'background-light': '#f5f5f4',
      'background-dark': '#1c1917',
    },
  },
  {
    name: 'ocean',
    displayName: 'Ocean',
    colors: {
      primary: '#0891b2',
      secondary: '#a1a1aa',
      accent: '#60a5fa',
      success: '#4ade80',
      danger: '#fb7185',
      warning: '#facc15',
      'content-light': '#ffffff',
      'content-dark': '#27272a',
      'background-light': '#f4f4f5',
      'background-dark': '#18181b',
    },
  },
    {
    name: 'sunset',
    displayName: 'Sunset',
    colors: {
      primary: '#f97316',
      secondary: '#7e22ce',
      accent: '#ec4899',
      success: '#22c55e',
      danger: '#ef4444',
      warning: '#eab308',
      'content-light': '#ffffff',
      'content-dark': '#2e1065',
      'background-light': '#fdf2f8',
      'background-dark': '#1e1b4b',
    },
  },
  {
    name: 'crimson',
    displayName: 'Crimson',
    colors: {
      primary: '#dc2626',
      secondary: '#57534e',
      accent: '#f59e0b',
      success: '#16a34a',
      danger: '#ef4444',
      warning: '#f59e0b',
      'content-light': '#ffffff',
      'content-dark': '#292524',
      'background-light': '#fef2f2',
      'background-dark': '#1e1b1b',
    },
  },
  {
    name: 'amethyst',
    displayName: 'Amethyst',
    colors: {
      primary: '#7c3aed',
      secondary: '#9ca3af',
      accent: '#ec4899',
      success: '#22c55e',
      danger: '#ef4444',
      warning: '#facc15',
      'content-light': '#ffffff',
      'content-dark': '#3730a3',
      'background-light': '#f5f3ff',
      'background-dark': '#1e1b2e',
    },
  },
  {
    name: 'teal',
    displayName: 'Teal',
    colors: {
      primary: '#0d9488',
      secondary: '#a1a1aa',
      accent: '#3b82f6',
      success: '#4ade80',
      danger: '#f87171',
      warning: '#facc15',
      'content-light': '#ffffff',
      'content-dark': '#18181b',
      'background-light': '#f0fdfa',
      'background-dark': '#132a28',
    },
  },
  {
    name: 'coffee',
    displayName: 'Coffee',
    colors: {
      primary: '#78350f',
      secondary: '#a8a29e',
      accent: '#fbbf24',
      success: '#4d7c0f',
      danger: '#b91c1c',
      warning: '#f59e0b',
      'content-light': '#ffffff',
      'content-dark': '#1c1917',
      'background-light': '#fefbf6',
      'background-dark': '#292524',
    },
  },
  {
    name: 'slate',
    displayName: 'Slate',
    colors: {
      primary: '#475569',
      secondary: '#94a3b8',
      accent: '#60a5fa',
      success: '#22c55e',
      danger: '#ef4444',
      warning: '#f59e0b',
      'content-light': '#ffffff',
      'content-dark': '#020617',
      'background-light': '#f1f5f9',
      'background-dark': '#0f172a',
    },
  },
  {
    name: 'rose',
    displayName: 'Rose',
    colors: {
      primary: '#e11d48',
      secondary: '#be185d',
      accent: '#f472b6',
      success: '#16a34a',
      danger: '#ef4444',
      warning: '#f97316',
      'content-light': '#ffffff',
      'content-dark': '#500724',
      'background-light': '#fff1f2',
      'background-dark': '#2c0b15',
    },
  },
  {
    name: 'cyber',
    displayName: 'Cyber',
    colors: {
      primary: '#0891b2',
      secondary: '#db2777',
      accent: '#a3e635',
      success: '#22c55e',
      danger: '#ef4444',
      warning: '#fef08a',
      'content-light': '#ffffff',
      'content-dark': '#171717',
      'background-light': '#f0f9ff',
      'background-dark': '#0c0a09',
    },
  },
];