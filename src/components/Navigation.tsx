import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useInvitation } from '../context/InvitationContext';
import { useBodyScrollLock, useEscape } from '../lib/hooks';
import { cn } from '../lib/cn';

const links = [
  { id: 'events', label: 'Celebrations' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'venue', label: 'Venue' },
];

export function Navigation() {
  const { inv, opened } = useInvitation();

  const [visible, setVisible] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState<string>('');
  const lastY = useRef(0);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useBodyScrollLock(menu);
  useEscape(() => {
    setMenu(false);
    menuBtn.current?.focus();
  }, menu);

  useEffect(() => {
    if (!opened) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const pastHero = y > window.innerHeight * 0.7;
        const delta = y - lastY.current;
        if (!pastHero) setVisible(false);
        else if (delta < -6) setVisible(true);
        else if (delta > 6) setVisible(false);
        lastY.current = y;
      });
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => {
      window.removeEventListener('scroll', on);
      cancelAnimationFrame(raf);
    };
  }, [opened]);

  useEffect(() => {
    const els = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menu) return;
    const root = document.getElementById('mobile-menu');
    const getItems = () =>
      [menuBtn.current, ...(root ? Array.from(root.querySelectorAll<HTMLElement>('a')) : [])].filter(Boolean) as HTMLElement[];
    getItems()[1]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const items = getItems();
      if (!items.length) return;
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (i === -1) return;
      e.preventDefault();
      const next = e.shiftKey ? (i - 1 + items.length) % items.length : (i + 1) % items.length;
      items[next]?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenu(false);
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  const show = visible || menu;

  return (
    <>
      {opened && (
        <button
          ref={menuBtn}
          type="button"
          className="glass fixed top-[max(0.75rem,env(safe-area-inset-top))] right-4 z-[70] grid h-12 w-12 place-items-center rounded-full text-on-deep md:hidden"
          aria-expanded={menu}
          aria-controls="mobile-menu"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          onClick={() => setMenu((v) => !v)}
        >
          {menu ? <X size={22} strokeWidth={1.4} /> : <Menu size={22} strokeWidth={1.4} />}
        </button>
      )}

      <m.header
        className="tone-dark glass fixed inset-x-0 top-0 z-[60] hidden !border-x-0 !border-t-0 !bg-[color-mix(in_srgb,var(--deep-2)_92%,transparent)] md:block"
        initial={false}
        animate={{ y: opened && show ? '0%' : '-110%' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={!opened}
      >
        <nav aria-label="Invitation sections" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-8 lg:px-10">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="script text-3xl leading-none text-gold-light"
            aria-label={`${inv.couple.displayName} — back to top`}
          >
            {inv.couple.monogram}
          </a>

          <ul className="flex items-center gap-5 lg:gap-8">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  aria-current={active === l.id ? 'true' : undefined}
                  className={cn(
                    'relative py-2 text-[0.68rem] uppercase tracking-[0.18em] text-on-deep-soft transition-colors hover:text-gold-light lg:tracking-[0.22em]',
                    active === l.id && 'text-gold-light',
                  )}
                >
                  {l.label}
                  <span
                    className={cn(
                      'absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold-light transition-transform duration-500',
                      active === l.id && 'scale-x-100',
                    )}
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </m.header>

      <AnimatePresence>
        {menu && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Invitation sections"
            className="tone-darker fixed inset-0 z-[55] flex flex-col items-center justify-center bg-deep-2 px-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <ul className="flex flex-col items-center gap-5 text-center">
              {links.map((l, i) => (
                <m.li
                  key={l.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.04 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={`#${l.id}`}
                    onClick={go(l.id)}
                    className="inline-flex min-h-12 items-center font-display text-[clamp(2rem,8vw,2.6rem)] font-light text-on-deep"
                  >
                    {l.label}
                  </a>
                </m.li>
              ))}
            </ul>
            <p className="script mt-10 text-3xl text-gold-light">{inv.couple.monogram}</p>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
