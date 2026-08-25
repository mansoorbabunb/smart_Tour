export interface ThemePalette {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  mode: 'dark' | 'light';
  colors: {
    primary: string;
    primaryHover: string;
    primaryGlow: string;
    accent: string;
    bgGradient: string;
    surfaceBg: string;
    cardBg: string;
    border: string;
    textPrimary: string;
    textSecondary: string;
    badgeBg: string;
    badgeText: string;
    sidebarBg: string;
    navbarBg: string;
  };
  previewColors: [string, string, string];
}

export const THEME_PALETTES: ThemePalette[] = [
  {
    id: 'emerald-aurora',
    name: 'Emerald Aurora',
    tagline: 'Deep Slate & Bioluminescent Teal',
    icon: '🌿',
    mode: 'dark',
    colors: {
      primary: '#14b8a6', // teal-500
      primaryHover: '#0d9488',
      primaryGlow: 'rgba(20, 184, 166, 0.35)',
      accent: '#10b981', // emerald-500
      bgGradient: 'linear-gradient(135deg, #0b1329 0%, #064e3b 45%, #0f172a 100%)',
      surfaceBg: 'rgba(15, 23, 42, 0.75)',
      cardBg: 'rgba(30, 41, 59, 0.7)',
      border: 'rgba(20, 184, 166, 0.2)',
      textPrimary: '#f8fafc',
      textSecondary: '#94a3b8',
      badgeBg: 'rgba(20, 184, 166, 0.2)',
      badgeText: '#2dd4bf',
      sidebarBg: 'rgba(15, 23, 42, 0.85)',
      navbarBg: 'rgba(15, 23, 42, 0.8)'
    },
    previewColors: ['#0f172a', '#14b8a6', '#10b981']
  },
  {
    id: 'sapphire-ocean',
    name: 'Sapphire Ocean',
    tagline: 'Deep Navy, Cobalt & Electric Cyan',
    icon: '🌊',
    mode: 'dark',
    colors: {
      primary: '#38bdf8', // sky-400
      primaryHover: '#0284c7',
      primaryGlow: 'rgba(56, 189, 248, 0.35)',
      accent: '#6366f1', // indigo-500
      bgGradient: 'linear-gradient(135deg, #070e28 0%, #1e1b4b 50%, #032b52 100%)',
      surfaceBg: 'rgba(15, 23, 42, 0.8)',
      cardBg: 'rgba(17, 24, 62, 0.7)',
      border: 'rgba(56, 189, 248, 0.22)',
      textPrimary: '#f0f9ff',
      textSecondary: '#93c5fd',
      badgeBg: 'rgba(56, 189, 248, 0.2)',
      badgeText: '#7dd3fc',
      sidebarBg: 'rgba(7, 14, 40, 0.88)',
      navbarBg: 'rgba(7, 14, 40, 0.82)'
    },
    previewColors: ['#070e28', '#38bdf8', '#6366f1']
  },
  {
    id: 'sunset-amber',
    name: 'Sunset Amber',
    tagline: 'Warm Twilight, Tangerine & Golden Glow',
    icon: '🌅',
    mode: 'dark',
    colors: {
      primary: '#f59e0b', // amber-500
      primaryHover: '#d97706',
      primaryGlow: 'rgba(245, 158, 11, 0.35)',
      accent: '#f43f5e', // rose-500
      bgGradient: 'linear-gradient(135deg, #180d19 0%, #451a03 50%, #1c1917 100%)',
      surfaceBg: 'rgba(28, 25, 23, 0.8)',
      cardBg: 'rgba(41, 23, 20, 0.75)',
      border: 'rgba(245, 158, 11, 0.22)',
      textPrimary: '#fffbeb',
      textSecondary: '#fed7aa',
      badgeBg: 'rgba(245, 158, 11, 0.2)',
      badgeText: '#fbbf24',
      sidebarBg: 'rgba(24, 13, 25, 0.88)',
      navbarBg: 'rgba(24, 13, 25, 0.82)'
    },
    previewColors: ['#180d19', '#f59e0b', '#f43f5e']
  },
  {
    id: 'cyber-violet',
    name: 'Cyber Violet',
    tagline: 'Nebula Purple & Neon Magenta',
    icon: '🔮',
    mode: 'dark',
    colors: {
      primary: '#c084fc', // purple-400
      primaryHover: '#9333ea',
      primaryGlow: 'rgba(192, 132, 252, 0.35)',
      accent: '#ec4899', // pink-500
      bgGradient: 'linear-gradient(135deg, #090514 0%, #3b0764 50%, #170728 100%)',
      surfaceBg: 'rgba(24, 12, 38, 0.8)',
      cardBg: 'rgba(38, 18, 59, 0.75)',
      border: 'rgba(192, 132, 252, 0.25)',
      textPrimary: '#faf5ff',
      textSecondary: '#d8b4fe',
      badgeBg: 'rgba(192, 132, 252, 0.2)',
      badgeText: '#e9d5ff',
      sidebarBg: 'rgba(15, 6, 26, 0.9)',
      navbarBg: 'rgba(15, 6, 26, 0.84)'
    },
    previewColors: ['#090514', '#c084fc', '#ec4899']
  },
  {
    id: 'forest-zen',
    name: 'Forest Zen',
    tagline: 'Deep Pine, Moss & Refreshing Mint',
    icon: '🌲',
    mode: 'dark',
    colors: {
      primary: '#34d399', // emerald-400
      primaryHover: '#059669',
      primaryGlow: 'rgba(52, 211, 153, 0.35)',
      accent: '#84cc16', // lime-500
      bgGradient: 'linear-gradient(135deg, #06170d 0%, #064e3b 45%, #0d2818 100%)',
      surfaceBg: 'rgba(12, 30, 20, 0.8)',
      cardBg: 'rgba(15, 41, 26, 0.75)',
      border: 'rgba(52, 211, 153, 0.22)',
      textPrimary: '#ecfdf5',
      textSecondary: '#a7f3d0',
      badgeBg: 'rgba(52, 211, 153, 0.2)',
      badgeText: '#6ee7b7',
      sidebarBg: 'rgba(6, 23, 13, 0.9)',
      navbarBg: 'rgba(6, 23, 13, 0.84)'
    },
    previewColors: ['#06170d', '#34d399', '#84cc16']
  },
  {
    id: 'midnight-obsidian',
    name: 'Midnight Obsidian',
    tagline: 'Deep OLED Black & Metallic Silver Chrome',
    icon: '🖤',
    mode: 'dark',
    colors: {
      primary: '#38bdf8',
      primaryHover: '#0284c7',
      primaryGlow: 'rgba(56, 189, 248, 0.3)',
      accent: '#94a3b8',
      bgGradient: 'linear-gradient(135deg, #020617 0%, #0f172a 50%, #000000 100%)',
      surfaceBg: 'rgba(15, 23, 42, 0.85)',
      cardBg: 'rgba(30, 41, 59, 0.7)',
      border: 'rgba(255, 255, 255, 0.12)',
      textPrimary: '#ffffff',
      textSecondary: '#cbd5e1',
      badgeBg: 'rgba(255, 255, 255, 0.12)',
      badgeText: '#e2e8f0',
      sidebarBg: 'rgba(2, 6, 23, 0.95)',
      navbarBg: 'rgba(2, 6, 23, 0.9)'
    },
    previewColors: ['#000000', '#38bdf8', '#94a3b8']
  },
  {
    id: 'luminous-day',
    name: 'Luminous Alabaster',
    tagline: 'Crisp Modern Daylight & Azure Blue',
    icon: '☀️',
    mode: 'light',
    colors: {
      primary: '#0284c7', // sky-600
      primaryHover: '#0369a1',
      primaryGlow: 'rgba(2, 132, 199, 0.25)',
      accent: '#0d9488', // teal-600
      bgGradient: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 45%, #f1f5f9 100%)',
      surfaceBg: 'rgba(255, 255, 255, 0.85)',
      cardBg: 'rgba(255, 255, 255, 0.92)',
      border: 'rgba(2, 132, 199, 0.18)',
      textPrimary: '#0f172a',
      textSecondary: '#475569',
      badgeBg: 'rgba(2, 132, 199, 0.12)',
      badgeText: '#0284c7',
      sidebarBg: 'rgba(255, 255, 255, 0.95)',
      navbarBg: 'rgba(255, 255, 255, 0.92)'
    },
    previewColors: ['#f8fafc', '#0284c7', '#0d9488']
  }
];

export const DEFAULT_THEME_ID = 'emerald-aurora';

export function getThemeById(id: string): ThemePalette {
  return THEME_PALETTES.find(t => t.id === id) || THEME_PALETTES[0];
}

export function applyThemeVariables(theme: ThemePalette) {
  if (typeof document === 'undefined') return;
  
  const root = document.documentElement;
  root.style.setProperty('--color-primary', theme.colors.primary);
  root.style.setProperty('--color-primary-hover', theme.colors.primaryHover);
  root.style.setProperty('--color-primary-glow', theme.colors.primaryGlow);
  root.style.setProperty('--color-accent', theme.colors.accent);
  root.style.setProperty('--theme-bg', theme.colors.bgGradient);
  root.style.setProperty('--theme-surface', theme.colors.surfaceBg);
  root.style.setProperty('--theme-card', theme.colors.cardBg);
  root.style.setProperty('--theme-border', theme.colors.border);
  root.style.setProperty('--theme-text-primary', theme.colors.textPrimary);
  root.style.setProperty('--theme-text-secondary', theme.colors.textSecondary);
  root.style.setProperty('--theme-badge-bg', theme.colors.badgeBg);
  root.style.setProperty('--theme-badge-text', theme.colors.badgeText);
  root.style.setProperty('--theme-sidebar-bg', theme.colors.sidebarBg);
  root.style.setProperty('--theme-navbar-bg', theme.colors.navbarBg);

  if (theme.mode === 'light') {
    root.classList.add('theme-light');
    root.classList.remove('theme-dark');
  } else {
    root.classList.add('theme-dark');
    root.classList.remove('theme-light');
  }
}
