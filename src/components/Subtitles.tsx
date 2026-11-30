import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {buildPages, captions, isKeyword} from '../captions';
import {C, SANS, SAFE, HEIGHT} from '../theme';

// Words highlighted in gold (names, dates, key terms of the narration)
const KEYWORDS = [
  'алаш', 'алашорда', 'бөкейхан', 'әлихан', 'байтұрсын', 'ахмет', 'дулат', 'міржақып',
  'қарқаралы', 'петиция', 'қазақ', 'орынбор', 'автоном', 'ұлттық', 'мемлекет', 'тәуелсіз',
  '1905', '1913', '1917', '1920', 'съезд', 'үкімет', 'революция', 'репрессия', 'қуғын', 'мұра',
  'жер', 'бірлік', 'білім', 'елдік', 'отан',
];

export const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pages = useMemo(() => buildPages(captions), []);
  const ms = (frame / fps) * 1000;
  const page = pages.find((p, i) => ms >= p.startMs && ms < (pages[i + 1]?.startMs ?? Infinity) && ms < p.endMs + 900);
  if (!page) return null;
  const enter = interpolate(ms - page.startMs, [0, 160], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const exit = interpolate(ms - page.endMs, [600, 900], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left: SAFE.left,
          right: SAFE.right,
          bottom: SAFE.bottom + 10,
          top: HEIGHT - SAFE.bottom - 220,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 50,
            lineHeight: 1.28,
            textAlign: 'center',
            color: C.beige,
            opacity: enter * exit,
            translate: `0 ${(1 - enter) * 10}px`,
            textShadow: '0 3px 12px rgba(0,0,0,0.95), 0 0 30px rgba(0,0,0,0.6), 0 1px 2px #000',
            padding: '10px 26px',
            borderRadius: 18,
            background: 'radial-gradient(ellipse at center, rgba(10,6,3,0.45) 0%, rgba(10,6,3,0) 75%)',
          }}
        >
          {page.words.map((w, i) => {
            const spoken = ms >= w.startMs - 40;
            const kw = isKeyword(w.text, KEYWORDS);
            return (
              <span
                key={i}
                style={{
                  color: kw ? C.goldLight : '#fbf3e2',
                  opacity: spoken ? 1 : 0.5,
                }}
              >
                {w.text}
                {i < page.words.length - 1 ? ' ' : ''}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
