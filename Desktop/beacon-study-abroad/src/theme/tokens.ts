// Color tokens ported 1:1 from the Claude Design prototype's CSS custom properties
// (project/Beacon Study Abroad.dc.html, :root/[data-theme] blocks).

export interface ColorTokens {
  bg: string;
  surface: string;
  surface2: string;
  surfaceVariant: string;
  onSurface: string;
  onSurface2: string;
  onSurface3: string;
  outline: string;
  outline2: string;
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  accent: string;
  accentContainer: string;
  onAccentContainer: string;
  amber: string;
  amberContainer: string;
  scrim: string;
  shadowColor: string;
  heroGradient: [string, string, string];
  navIndicator: string;
}

export const lightTokens: ColorTokens = {
  bg: '#f4f3fb',
  surface: '#ffffff',
  surface2: '#faf9ff',
  surfaceVariant: '#ecebf6',
  onSurface: '#1a1924',
  onSurface2: '#615f70',
  onSurface3: '#908ea0',
  outline: '#d3d1e0',
  outline2: '#eceaf4',
  primary: '#4f46e5',
  onPrimary: '#ffffff',
  primaryContainer: '#e3e0ff',
  onPrimaryContainer: '#221a78',
  accent: '#0e9384',
  accentContainer: '#d2f4ee',
  onAccentContainer: '#064f48',
  amber: '#d98a0b',
  amberContainer: '#fbeccf',
  scrim: 'rgba(22,20,45,.42)',
  shadowColor: 'rgba(26,24,52,.12)',
  heroGradient: ['#5b52f0', '#4f46e5', '#3b2db8'],
  navIndicator: 'rgba(20,18,40,.28)',
};

export const darkTokens: ColorTokens = {
  bg: '#0f0e16',
  surface: '#1a1923',
  surface2: '#211f2c',
  surfaceVariant: '#2a2837',
  onSurface: '#e9e6f4',
  onSurface2: '#a8a4ba',
  onSurface3: '#76738a',
  outline: '#3a3850',
  outline2: '#272533',
  primary: '#b0a8ff',
  onPrimary: '#1d1480',
  primaryContainer: '#352f7d',
  onPrimaryContainer: '#e4e0ff',
  accent: '#5fe3cf',
  accentContainer: '#0d3b36',
  onAccentContainer: '#b6f4ea',
  amber: '#f0b440',
  amberContainer: '#3a2c0c',
  scrim: 'rgba(0,0,0,.6)',
  shadowColor: 'rgba(0,0,0,.5)',
  heroGradient: ['#5b52f0', '#4f46e5', '#3b2db8'],
  navIndicator: 'rgba(255,255,255,.6)',
};

// Brand constants that don't change with theme.
export const brand = {
  indigo: '#4f46e5',
  indigoSoft: '#8b82ff',
  indigoDeep: '#3d31bd',
  teal: '#0e9384',
  tealSoft: '#3fd9c4',
  tealBright: '#5fe3cf',
  rose: '#e0457b',
  amber: '#f0b440',
  facebookBlue: '#1877F2',
};
