import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Invitation, ThemeId } from '../types';
import { applyTheme } from '../data/themes';
import { useMusic, type MusicController } from '../lib/hooks';

interface Ctx {
  inv: Invitation;
  theme: ThemeId;
  opened: boolean;
  open: () => void;
  music: MusicController;
  /** Optional personalised guest name from ?guest=Name */
  guest: string | null;
}

const InvitationContext = createContext<Ctx | null>(null);

export const useInvitation = () => {
  const v = useContext(InvitationContext);
  if (!v) throw new Error('useInvitation must be used inside <InvitationProvider>');
  return v;
};

const readGuest = (): string | null => {
  const g = new URLSearchParams(window.location.search).get('guest');
  if (!g) return null;
  const clean = g.replace(/[<>]/g, '').trim().slice(0, 48);
  return clean || null;
};

export function InvitationProvider({ inv, children }: { inv: Invitation; children: ReactNode }) {
  const theme: ThemeId = 'royal';
  const [opened, setOpened] = useState(false);
  const music = useMusic(inv.music);
  const guest = useMemo(readGuest, []);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const open = useCallback(() => setOpened(true), []);

  useEffect(() => {
    const when = new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: inv.timeZone,
    }).format(new Date(inv.weddingDate));
    document.title = `${inv.couple.displayName} · Wedding Invitation · ${when}`;
  }, [inv.couple.displayName, inv.timeZone, inv.weddingDate]);

  const value = useMemo<Ctx>(
    () => ({ inv, theme, opened, open, music, guest }),
    [inv, theme, opened, open, music, guest],
  );

  return <InvitationContext.Provider value={value}>{children}</InvitationContext.Provider>;
}
