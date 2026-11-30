import React, { useState } from 'react';

import { isChristmasSeason } from './christmasConfig';

const KEY = 'base-xmas-banner-closed';

/** Small Christmas tree with a star and baubles. */
const Tree: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 40 48"
    width={size}
    height={(size * 48) / 40}
  >
    <polygon
      points="20,4 21.8,8.6 26.6,8.6 22.7,11.4 24.2,16 20,13.2 15.8,16 17.3,11.4 13.4,8.6 18.2,8.6"
      fill="#FFC23D"
    />
    <polygon points="20,12 30,24 10,24" fill="#2BBF5A" />
    <polygon points="20,18 33,33 7,33" fill="#1FA24B" />
    <polygon points="20,25 36,42 4,42" fill="#16893D" />
    <rect x="17" y="42" width="6" height="5" rx="1" fill="#8A5A2B" />
    <circle cx="16" cy="22" r="1.8" fill="#E03131" />
    <circle cx="24" cy="30" r="1.8" fill="#FFC23D" />
    <circle cx="13" cy="37" r="1.8" fill="#FFFFFF" />
    <circle cx="27" cy="38" r="1.8" fill="#E03131" />
    <circle cx="20" cy="34" r="1.6" fill="#7CC4FF" />
  </svg>
);

/**
 * Christmas greeting shown above the header during the season (same window
 * as the logo's Santa hat). Visitors can close it for the rest of the visit.
 */
const ChristmasBanner: React.FC = () => {
  const [closed, setClosed] = useState(() => {
    try {
      return sessionStorage.getItem(KEY) === '1';
    } catch {
      return false;
    }
  });

  if (closed || !isChristmasSeason()) return null;

  const close = () => {
    setClosed(true);
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* storage unavailable */
    }
  };

  const year =
    new Date().getMonth() === 11
      ? new Date().getFullYear() + 1
      : new Date().getFullYear();

  return (
    <aside className="xmas-bar" aria-label="Season's greetings">
      <div className="wrap">
        <Tree />
        <span>
          <b>Merry Christmas!</b> Asante for growing with Base this year.
          <span className="hide-xs">
            {' '}
            Wishing you a joyful season and a prosperous {year}.
          </span>
        </span>
        <Tree size={22} />
      </div>
      <button
        type="button"
        className="x"
        aria-label="Close the Christmas greeting"
        onClick={close}
      >
        ×
      </button>
    </aside>
  );
};

export default ChristmasBanner;
