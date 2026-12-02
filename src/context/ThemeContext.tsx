import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export type ThemeId =
  | 'navy-gold'
  | 'jarvis-azure'
  | 'emerald-core'
  | 'titanium-amber'
  | 'obsidian-platinum'
  | 'crimson-vanguard'
  | 'sapphire-quantum'
  | 'copper-monolith'
  | 'arctic-cobalt'
  | 'amethyst-sovereign';

export interface PortfolioTheme {
  id: ThemeId;
  name: string;
  subtitle: string;
  bgMain: string;
  bgDeep: string;
  bgCardTop: string;
  bgCardBottom: string;
  accent: string;
  accentLight: string;
  accentSoft: string;
  accentRgb: string;
  secondary: string;
  secondaryRgb: string;
}

export const PORTFOLIO_THEMES: PortfolioTheme[] = [
  {
    id: 'navy-gold',
    name: 'Navy & Gold',
    subtitle: 'Signature Resume',
    bgMain: '#1B2538',
    bgDeep: '#131B2B',
    bgCardTop: 'rgba(35, 48, 72, 0.74)',
    bgCardBottom: 'rgba(22, 31, 48, 0.86)',
    accent: '#C9A24D',
    accentLight: '#E6C677',
    accentSoft: '#FFF0C2',
    accentRgb: '201, 162, 77',
    secondary: '#7AA2D4',
    secondaryRgb: '122, 162, 212',
  },
  {
    id: 'jarvis-azure',
    name: 'JARVIS Azure',
    subtitle: 'Holographic HUD',
    bgMain: '#0F172A',
    bgDeep: '#090F1D',
    bgCardTop: 'rgba(23, 37, 66, 0.72)',
    bgCardBottom: 'rgba(12, 20, 38, 0.86)',
    accent: '#4FB8E8',
    accentLight: '#8AD4F5',
    accentSoft: '#E0F4FF',
    accentRgb: '79, 184, 232',
    secondary: '#C9A24D',
    secondaryRgb: '201, 162, 77',
  },
  {
    id: 'emerald-core',
    name: 'Emerald Kernel',
    subtitle: 'Systems Console',
    bgMain: '#0E1B1A',
    bgDeep: '#081211',
    bgCardTop: 'rgba(20, 42, 39, 0.72)',
    bgCardBottom: 'rgba(11, 24, 22, 0.86)',
    accent: '#34D399',
    accentLight: '#6EE7B7',
    accentSoft: '#D1FAE5',
    accentRgb: '52, 211, 153',
    secondary: '#7AA2D4',
    secondaryRgb: '122, 162, 212',
  },
  {
    id: 'titanium-amber',
    name: 'Stark Titanium',
    subtitle: 'Mark Armor',
    bgMain: '#1A161F',
    bgDeep: '#110E15',
    bgCardTop: 'rgba(39, 32, 48, 0.74)',
    bgCardBottom: 'rgba(22, 18, 28, 0.86)',
    accent: '#E59A54',
    accentLight: '#F3B87E',
    accentSoft: '#FFE8D1',
    accentRgb: '229, 154, 84',
    secondary: '#7AA2D4',
    secondaryRgb: '122, 162, 212',
  },
  {
    id: 'obsidian-platinum',
    name: 'Obsidian Platinum',
    subtitle: 'Stealth Aerospace',
    bgMain: '#14171F',
    bgDeep: '#0B0D13',
    bgCardTop: 'rgba(29, 34, 46, 0.74)',
    bgCardBottom: 'rgba(15, 18, 26, 0.88)',
    accent: '#B8C7DC',
    accentLight: '#DAE4F2',
    accentSoft: '#F1F5FA',
    accentRgb: '184, 199, 220',
    secondary: '#60A5FA',
    secondaryRgb: '96, 165, 250',
  },
  {
    id: 'crimson-vanguard',
    name: 'Mark VII Crimson',
    subtitle: 'Executive Alloy',
    bgMain: '#1C141A',
    bgDeep: '#120C11',
    bgCardTop: 'rgba(42, 27, 36, 0.74)',
    bgCardBottom: 'rgba(22, 14, 20, 0.88)',
    accent: '#E2B15B',
    accentLight: '#F2CE88',
    accentSoft: '#FFF1D0',
    accentRgb: '226, 177, 91',
    secondary: '#E06072',
    secondaryRgb: '224, 96, 114',
  },
  {
    id: 'sapphire-quantum',
    name: 'Sapphire Quantum',
    subtitle: 'Neural Compute',
    bgMain: '#0D1526',
    bgDeep: '#070C18',
    bgCardTop: 'rgba(21, 35, 64, 0.74)',
    bgCardBottom: 'rgba(10, 17, 34, 0.88)',
    accent: '#60A5FA',
    accentLight: '#93C5FD',
    accentSoft: '#DBEAFE',
    accentRgb: '96, 165, 250',
    secondary: '#E0C068',
    secondaryRgb: '224, 192, 104',
  },
  {
    id: 'copper-monolith',
    name: 'Copper Monolith',
    subtitle: 'Industrial Alloy',
    bgMain: '#181312',
    bgDeep: '#0E0B0A',
    bgCardTop: 'rgba(40, 30, 27, 0.74)',
    bgCardBottom: 'rgba(20, 15, 14, 0.88)',
    accent: '#D98A5F',
    accentLight: '#EEAB86',
    accentSoft: '#FCE5D6',
    accentRgb: '217, 138, 95',
    secondary: '#8FB3D9',
    secondaryRgb: '143, 179, 217',
  },
  {
    id: 'arctic-cobalt',
    name: 'Arctic Cobalt',
    subtitle: 'Cryo Silicon',
    bgMain: '#0E1821',
    bgDeep: '#080E15',
    bgCardTop: 'rgba(20, 36, 48, 0.74)',
    bgCardBottom: 'rgba(10, 19, 27, 0.88)',
    accent: '#5EEAD4',
    accentLight: '#99F6E4',
    accentSoft: '#CCFBF1',
    accentRgb: '94, 234, 212',
    secondary: '#93C5FD',
    secondaryRgb: '147, 197, 253',
  },
  {
    id: 'amethyst-sovereign',
    name: 'Amethyst Sovereign',
    subtitle: 'Executive Studio',
    bgMain: '#151221',
    bgDeep: '#0C0A15',
    bgCardTop: 'rgba(34, 28, 52, 0.74)',
    bgCardBottom: 'rgba(17, 14, 28, 0.88)',
    accent: '#C4A7F2',
    accentLight: '#DDD0F9',
    accentSoft: '#F3EEFF',
    accentRgb: '196, 167, 242',
    secondary: '#E6C677',
    secondaryRgb: '230, 198, 119',
  },
];

export type RobotStyle = 'apex-wing' | 'aegis-orbital' | 'stealth-core';

interface ThemeContextValue {
  theme: PortfolioTheme;
  setThemeId: (id: ThemeId) => void;
  robotStyle: RobotStyle;
  setRobotStyle: (style: RobotStyle) => void;
  beamEnabled: boolean;
  setBeamEnabled: (enabled: boolean) => void;
  robotVisible: boolean;
  setRobotVisible: (visible: boolean) => void;
  flightFollow: boolean;
  setFlightFollow: (follow: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: PORTFOLIO_THEMES[0],
  setThemeId: () => {},
  robotStyle: 'apex-wing',
  setRobotStyle: () => {},
  beamEnabled: true,
  setBeamEnabled: () => {},
  robotVisible: true,
  setRobotVisible: () => {},
  flightFollow: true,
  setFlightFollow: () => {},
});

const ROBOT_STYLES: RobotStyle[] = ['apex-wing', 'aegis-orbital', 'stealth-core'];

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    if (typeof window === 'undefined') return 'navy-gold';
    const saved = window.localStorage.getItem('portfolio-theme-id') as ThemeId | null;
    return PORTFOLIO_THEMES.some((t) => t.id === saved) && saved ? saved : 'navy-gold';
  });

  const [robotStyle, setRobotStyle] = useState<RobotStyle>(() => {
    if (typeof window === 'undefined') return 'apex-wing';
    const saved = window.localStorage.getItem('portfolio-robot-style') as RobotStyle | null;
    return saved && ROBOT_STYLES.includes(saved) ? saved : 'apex-wing';
  });

  const [beamEnabled, setBeamEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('portfolio-robot-beam');
    return saved === null ? true : saved === 'true';
  });

  const [robotVisible, setRobotVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('portfolio-robot-visible');
    return saved === null ? true : saved === 'true';
  });

  const [flightFollow, setFlightFollow] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('portfolio-robot-follow');
    return saved === null ? true : saved === 'true';
  });

  const theme = PORTFOLIO_THEMES.find((t) => t.id === themeId) ?? PORTFOLIO_THEMES[0];

  useEffect(() => {
    window.localStorage.setItem('portfolio-theme-id', theme.id);
    const root = document.documentElement;
    root.style.setProperty('--bg-main', theme.bgMain);
    root.style.setProperty('--bg-deep', theme.bgDeep);
    root.style.setProperty('--bg-card-top', theme.bgCardTop);
    root.style.setProperty('--bg-card-bottom', theme.bgCardBottom);
    root.style.setProperty('--accent', theme.accent);
    root.style.setProperty('--accent-light', theme.accentLight);
    root.style.setProperty('--accent-soft', theme.accentSoft);
    root.style.setProperty('--accent-rgb', theme.accentRgb);
    root.style.setProperty('--secondary', theme.secondary);
    root.style.setProperty('--secondary-rgb', theme.secondaryRgb);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem('portfolio-robot-style', robotStyle);
  }, [robotStyle]);

  useEffect(() => {
    window.localStorage.setItem('portfolio-robot-beam', String(beamEnabled));
  }, [beamEnabled]);

  useEffect(() => {
    window.localStorage.setItem('portfolio-robot-visible', String(robotVisible));
  }, [robotVisible]);

  useEffect(() => {
    window.localStorage.setItem('portfolio-robot-follow', String(flightFollow));
  }, [flightFollow]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setThemeId,
        robotStyle,
        setRobotStyle,
        beamEnabled,
        setBeamEnabled,
        robotVisible,
        setRobotVisible,
        flightFollow,
        setFlightFollow,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
