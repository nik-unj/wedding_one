import type { ThemeId } from '../types';

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  /** `<meta name="theme-color">` */
  chrome: string;
  /** Google Fonts stylesheet for this theme. */
  fontsHref: string;
}

/** Royal Heritage is the only theme. Colours live in `index.css`. */
export const themes: Record<ThemeId, ThemeMeta> = {
  royal: {
    id: 'royal',
    name: 'Royal Heritage',
    chrome: '#2E0912',
    fontsHref:
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Jost:wght@300;400;500&family=Pinyon+Script&display=swap',
  },
};

const loaded = new Set<string>();

/** Apply Royal Heritage and load its web fonts once. */
export function applyTheme(id: ThemeId = 'royal') {
  const meta = themes[id];
  const root = document.documentElement;
  root.dataset.theme = id;

  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', meta.chrome);

  if (!loaded.has(meta.fontsHref)) {
    loaded.add(meta.fontsHref);
    const existing = document.getElementById('theme-fonts') as HTMLLinkElement | null;
    if (existing && existing.href === meta.fontsHref) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = meta.fontsHref;
    document.head.appendChild(link);
  }
}
