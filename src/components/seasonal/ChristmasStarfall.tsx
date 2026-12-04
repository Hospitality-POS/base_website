import { useLocation } from '@umijs/max';
import React, { useEffect, useMemo, useRef, useState } from 'react';

import { isChristmasSeason } from './christmasConfig';

const COUNT = 34;
const COLORS = ['#FFC23D', '#FFD666', '#F5A524', '#E03131', '#FFFFFF'];

/** Five-point star, the same shape as the one on the banner's trees. */
const Star: React.FC<{ color: string }> = ({ color }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="100%" height="100%">
    <polygon
      points="12,1.5 14.9,8.6 22.5,9.2 16.7,14.1 18.5,21.6 12,17.6 5.5,21.6 7.3,14.1 1.5,9.2 9.1,8.6"
      fill={color}
      stroke="rgba(120, 72, 0, 45%)"
      strokeWidth="0.8"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Christmas stars that fall from the top of the page (through the greeting
 * banner and the header) and fade out at the bottom of the page's first
 * section, the hero. Purely decorative: no pointer events, hidden for
 * visitors who prefer reduced motion, and only during the Christmas season.
 */
const ChristmasStarfall: React.FC = () => {
  const { pathname } = useLocation();
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const active = isChristmasSeason();

  // Random but stable per mount, so re-renders don't reshuffle the stars.
  const stars = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => ({
        left: Math.random() * 100,
        size: 9 + Math.random() * 10,
        duration: 7 + Math.random() * 7,
        delay: -Math.random() * 14,
        sway: 10 + Math.random() * 24,
        spin: (Math.random() < 0.5 ? -1 : 1) * (90 + Math.random() * 270),
        color: COLORS[i % COLORS.length],
      })),
    [],
  );

  // Fall as far as the bottom of the first section on the page (the hero).
  useEffect(() => {
    if (!active) return undefined;
    const root = ref.current?.parentElement;
    if (!root) return undefined;

    // The page (and its hero) can render after this runs, so keep watching
    // whichever hero is current and re-measure whenever it changes size.
    const watch: { ro: ResizeObserver | null; hero: Element | null } = {
      ro: null,
      hero: null,
    };
    const measure = () => {
      const hero = root.querySelector('main section');
      if (hero && hero !== watch.hero && watch.ro) {
        if (watch.hero) watch.ro.unobserve(watch.hero);
        watch.ro.observe(hero);
        watch.hero = hero;
      }
      const rootTop = root.getBoundingClientRect().top;
      const bottom = hero
        ? hero.getBoundingClientRect().bottom
        : root.querySelector('main')?.getBoundingClientRect().top ?? 0;
      setHeight(Math.max(0, Math.round(bottom - rootTop)));
    };

    const ro = new ResizeObserver(measure);
    watch.ro = ro;
    ro.observe(root);
    measure();
    const mo = new MutationObserver(measure);
    const main = root.querySelector('main');
    if (main) mo.observe(main, { childList: true, subtree: true });
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    return () => {
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
    };
  }, [active, pathname]);

  if (!active) return null;

  return (
    <div
      ref={ref}
      className="xmas-starfall"
      aria-hidden="true"
      style={{ height, '--fall': `${height}px` } as React.CSSProperties}
    >
      {stars.map((s, i) => (
        <span
          // eslint-disable-next-line react/no-array-index-key
          key={i}
          className="xmas-star"
          style={
            {
              left: `${s.left}%`,
              width: s.size,
              height: s.size,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            } as React.CSSProperties
          }
        >
          <span
            className="xmas-star-inner"
            style={
              {
                animationDuration: `${s.duration / 3}s`,
                animationDelay: `${s.delay}s`,
                '--sway': `${s.sway}px`,
                '--spin': `${s.spin}deg`,
              } as React.CSSProperties
            }
          >
            <Star color={s.color} />
          </span>
        </span>
      ))}
    </div>
  );
};

export default ChristmasStarfall;
