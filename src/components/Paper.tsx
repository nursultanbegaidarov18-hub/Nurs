import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../theme';

/** Procedural aged-paper background (SVG turbulence + stains), no external image required. */
export const PaperBackground: React.FC<{tone?: 'warm' | 'dark'; seed?: number}> = ({tone = 'dark', seed = 3}) => {
  const base =
    tone === 'warm'
      ? `radial-gradient(ellipse at 50% 40%, #e9d5ad 0%, #cfae7a 55%, #8a6538 100%)`
      : `radial-gradient(ellipse at 50% 38%, #4a321c 0%, #2b1a0e 55%, #120a04 100%)`;
  return (
    <AbsoluteFill style={{background: base}}>
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: tone === 'warm' ? 0.45 : 0.35, mixBlendMode: 'multiply'}}>
        <filter id={`paper-${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={4} seed={seed} />
          <feColorMatrix
            values="0 0 0 0 0.45  0 0 0 0 0.30  0 0 0 0 0.15  0 0 0 1.4 -0.35"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#paper-${seed})`} />
      </svg>
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.25, mixBlendMode: 'overlay'}}>
        <filter id={`fiber-${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={seed + 9} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#fiber-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Torn-edge paper card (used for cards, document frames). */
export const PaperCard: React.FC<{
  width: number;
  height: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  seed?: number;
}> = ({width, height, children, style, seed = 1}) => (
  <div
    style={{
      position: 'relative',
      width,
      height,
      background: `linear-gradient(160deg, #efdfbf 0%, ${C.paper} 50%, #c9a874 100%)`,
      boxShadow: '0 30px 60px rgba(0,0,0,0.55), inset 0 0 80px rgba(110,70,30,0.45)',
      overflow: 'hidden',
      ...style,
    }}
  >
    <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.4, mixBlendMode: 'multiply'}}>
      <filter id={`card-${seed}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={3} seed={seed} />
        <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.33  0 0 0 0 0.15  0 0 0 1.2 -0.3" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#card-${seed})`} />
    </svg>
    <div style={{position: 'relative', width: '100%', height: '100%'}}>{children}</div>
  </div>
);
