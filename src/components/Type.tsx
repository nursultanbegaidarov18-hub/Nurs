import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SERIF, SANS} from '../theme';

const textShadow = '0 4px 18px rgba(0,0,0,0.75), 0 2px 4px rgba(0,0,0,0.6)';

/** Big animated historical date: rolls the number up from `fromYear`. */
export const BigDate: React.FC<{
  year: number;
  fromYear?: number;
  delay?: number;
  suffix?: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({year, fromYear, delay = 0, suffix, size = 150, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - delay, fps, config: {damping: 200}, durationInFrames: 30});
  const count = interpolate(frame - delay, [0, 28], [fromYear ?? year - 12, year], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const lineW = interpolate(frame - delay, [10, 40], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{textAlign: 'center', opacity: s, translate: `0 ${(1 - s) * 40}px`, ...style}}>
      <div
        style={{
          fontFamily: SERIF,
          fontWeight: 900,
          fontSize: size,
          lineHeight: 1,
          letterSpacing: 6,
          color: C.gold,
          backgroundImage: `linear-gradient(180deg, ${C.goldLight} 10%, ${C.gold} 55%, #9b7128 100%)`,
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.7))',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {Math.round(count)}
        {suffix ? <span style={{fontSize: size * 0.32, letterSpacing: 2, marginLeft: 18}}>{suffix}</span> : null}
      </div>
      <div style={{margin: '14px auto 0', height: 3, width: `${lineW * 0.6}%`, background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
    </div>
  );
};

/** Title that reveals letter-spacing + blur, optionally clipped from below. */
export const Title: React.FC<{
  children: React.ReactNode;
  delay?: number;
  size?: number;
  color?: string;
  weight?: number;
  font?: 'serif' | 'sans';
  style?: React.CSSProperties;
  upper?: boolean;
}> = ({children, delay = 0, size = 84, color = C.beige, weight = 700, font = 'serif', style, upper = false}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <div
      style={{
        fontFamily: font === 'serif' ? SERIF : SANS,
        fontWeight: weight,
        fontSize: size,
        lineHeight: 1.15,
        color,
        textAlign: 'center',
        textShadow,
        opacity: p,
        filter: `blur(${(1 - p) * 6}px)`,
        translate: `0 ${(1 - p) * 24}px`,
        textTransform: upper ? 'uppercase' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Gold ornamental divider. */
export const Ornament: React.FC<{delay?: number; width?: number}> = ({delay = 0, width = 420}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 25], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <svg width={width} height={30} viewBox="0 0 420 30" style={{display: 'block', margin: '0 auto', opacity: p}}>
      <line x1={210 - 190 * p} y1="15" x2="180" y2="15" stroke={C.gold} strokeWidth="2" />
      <line x1="240" y1="15" x2={210 + 190 * p} y2="15" stroke={C.gold} strokeWidth="2" />
      <path d="M210 3 L222 15 L210 27 L198 15 Z" fill="none" stroke={C.gold} strokeWidth="2" />
      <circle cx="210" cy="15" r="4" fill={C.gold} />
      <circle cx="186" cy="15" r="3" fill={C.gold} />
      <circle cx="234" cy="15" r="3" fill={C.gold} />
    </svg>
  );
};

export const Kicker: React.FC<{children: React.ReactNode; delay?: number; style?: React.CSSProperties}> = ({children, delay = 0, style}) => (
  <Title delay={delay} size={34} weight={600} font="sans" color={C.goldLight} upper style={{letterSpacing: 8, ...style}}>
    {children}
  </Title>
);
