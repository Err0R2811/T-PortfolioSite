import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GooeyNav, NavItem } from './GooeyNav';
import { Monogram } from './Monogram';
import { ResumeButton } from './ResumeButton';

const NAV_ITEMS: NavItem[] = [
  { href: '#work', label: 'Work' },
  { href: '#approach', label: 'Mindset' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export const Header: React.FC<{ onOpenResume: () => void }> = ({ onOpenResume }) => {
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.querySelector(item.href)).filter(
      (el): el is Element => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = `#${visible[0].target.id}`;
          const idx = NAV_ITEMS.findIndex((item) => item.href === id);
          if (idx !== -1) setActiveIdx(idx);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 glass-panel border-x-0 border-t-0"
      role="banner"
    >
      <nav
        ref={navRef}
        className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between"
        aria-label="Primary"
      >
        <a
          href="#"
          className="font-semibold text-sm tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary flex items-center gap-2 text-foreground rounded"
          aria-label={`${PROFILE.name}, home`}
        >
          <Monogram className="w-7 h-7 text-primary" />
          {PROFILE.name}
        </a>

        <div className="hidden md:block">
          <GooeyNav items={NAV_ITEMS} initialActiveIndex={0} activeIndexOverride={activeIdx} />
        </div>

        <div className="hidden md:block">
          <ResumeButton variant="ghost" onOpen={onOpenResume} />
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="md:hidden w-11 h-11 flex items-center justify-center rounded-md hover:bg-muted/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-border bg-background/95 backdrop-blur"
          >
            <ul className="px-6 py-4 space-y-1" role="list">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 py-3 px-3 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors font-mono"
                  >
                    <span className="text-primary/60 text-xs" aria-hidden="true">
                      0{idx + 1}.
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-border">
                <div className="px-3 py-2">
                  <ResumeButton
                    variant="ghost"
                    onOpen={() => {
                      setOpen(false);
                      onOpenResume();
                    }}
                  />
                </div>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
