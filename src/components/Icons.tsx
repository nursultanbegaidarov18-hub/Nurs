import React from 'react';
import {C} from '../theme';

type P = {size?: number; color?: string};
const S: React.FC<P & {children: React.ReactNode}> = ({size = 110, color = C.gold, children}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

/** Land integrity: steppe horizon inside a bordered map shape. */
export const IconLand: React.FC<P> = (p) => (
  <S {...p}>
    <path d="M14 30 L36 20 L62 28 L86 18 L86 76 L62 84 L36 74 L14 82 Z" />
    <path d="M36 20 L36 74 M62 28 L62 84" opacity={0.6} />
    <circle cx="50" cy="50" r="6" />
  </S>
);
/** National governance: shanyrak (yurt crown). */
export const IconGov: React.FC<P> = (p) => (
  <S {...p}>
    <circle cx="50" cy="50" r="34" />
    <circle cx="50" cy="50" r="12" />
    <path d="M38 50 H62 M50 38 V62 M41.5 41.5 L58.5 58.5 M58.5 41.5 L41.5 58.5" />
    <path d="M50 16 V38 M50 62 V84 M16 50 H38 M62 50 H84" opacity={0.6} />
  </S>
);
/** Education & science: open book. */
export const IconBook: React.FC<P> = (p) => (
  <S {...p}>
    <path d="M50 28 C40 20 24 20 14 24 V78 C24 74 40 74 50 82 C60 74 76 74 86 78 V24 C76 20 60 20 50 28 Z" />
    <path d="M50 28 V82" />
    <path d="M22 36 C30 34 38 35 44 38 M22 48 C30 46 38 47 44 50 M56 38 C62 35 70 34 78 36 M56 50 C62 47 70 46 78 48" opacity={0.6} />
  </S>
);
/** People's rights: scales. */
export const IconScales: React.FC<P> = (p) => (
  <S {...p}>
    <path d="M50 14 V84 M30 84 H70 M20 28 H80" />
    <path d="M20 28 L8 56 H32 Z M80 28 L68 56 H92 Z" />
    <circle cx="50" cy="14" r="4" />
  </S>
);

export const Person: React.FC<{size?: number; color: string; style?: React.CSSProperties}> = ({size = 120, color, style}) => (
  <svg width={size * 0.7} height={size} viewBox="0 0 70 100" style={style}>
    <circle cx="35" cy="22" r="15" fill={color} />
    <path d="M8 98 V64 C8 48 20 40 35 40 C50 40 62 48 62 64 V98 Z" fill={color} />
  </svg>
);
