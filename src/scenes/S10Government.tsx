import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Person} from '../components/Icons';
import {PaperBackground} from '../components/Paper';
import {Kicker, Ornament, Title} from '../components/Type';
import {CUES_MS} from '../timeline';
import {C, SANS, SERIF} from '../theme';
import {Atmosphere, SceneProps, local} from './common';

const CountUp: React.FC<{to: number; at: number; color: string; label: string; size?: number}> = ({to, at, color, label, size = 130}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const v = interpolate(frame - at, [0, 26], [0, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const s = spring({frame: frame - at, fps, config: {damping: 200}});
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 28, opacity: s, translate: `${(1 - s) * -40}px 0`}}>
      <div style={{fontFamily: SERIF, fontWeight: 900, fontSize: size, color, width: size * 1.35, textAlign: 'right', fontVariantNumeric: 'tabular-nums', textShadow: '0 6px 18px rgba(0,0,0,0.6)'}}>
        {Math.round(v)}
      </div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, color: C.beige, lineHeight: 1.25, maxWidth: 520}}>{label}</div>
    </div>
  );
};

/** SCENE 10 — Government composition: 25 seats = 15 Kazakh + 10 other nationalities. */
export const S10Government: React.FC<SceneProps> = ({from}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const n25 = local(from, CUES_MS.n25);
  const n10 = local(from, CUES_MS.n10);
  const n15 = n10 + 28; // 15 = 25 − 10, shown right after the narrator names the 10 seats
  const KAZ = '#e2b453';
  const OTHER = '#9c8a74';
  return (
    <AbsoluteFill>
      <PaperBackground tone="dark" seed={101} />
      <AbsoluteFill style={{paddingTop: 240, alignItems: 'center'}}>
        <Kicker delay={4}>Үкімет құрамы</Kicker>
        <div style={{height: 12}} />
        <Title delay={8} size={72} weight={800} color={C.beige}>
          Алашорда үкіметі
        </Title>
        <div style={{height: 16}} />
        <Ornament delay={14} />
      </AbsoluteFill>
      {/* 25 silhouettes, 5×5 */}
      <AbsoluteFill style={{width: "auto", top: 500, left: 170, right: 230, height: 440}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', rowGap: 4, justifyItems: 'center'}}>
          {new Array(25).fill(0).map((_, i) => {
            const appear = spring({frame: frame - n25 - i * 1.2, fps, config: {damping: 14, stiffness: 140}});
            const isOther = i >= 15;
            const colorP = interpolate(frame, [(isOther ? n10 : n15) + (i % 5), (isOther ? n10 : n15) + 12 + (i % 5)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            const base = [212, 196, 170];
            const target = isOther ? [156, 138, 116] : [226, 180, 83];
            const col = base.map((b, k) => Math.round(b + (target[k] - b) * colorP));
            return (
              <div key={i} style={{opacity: appear, scale: `${0.6 + 0.4 * appear}`}}>
                <Person size={82} color={`rgb(${col.join(',')})`} style={{filter: !isOther && colorP > 0.5 ? 'drop-shadow(0 0 10px rgba(240,205,122,0.6))' : undefined}} />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{width: "auto", top: 960, left: 80, right: 140, display: 'flex', flexDirection: 'column', gap: 4}}>
        <CountUp to={25} at={n25} color={C.goldLight} label="Үкіметтегі орын саны" size={90} />
        <CountUp to={15} at={n15} color={KAZ} label="Қазақ өкілдеріне арналған орын" size={70} />
        <CountUp to={10} at={n10} color={OTHER} label="Өзге ұлт өкілдеріне арналған орын" size={70} />
      </AbsoluteFill>
      <Atmosphere leak={0.2} seed="s10" dust={0.5} />
    </AbsoluteFill>
  );
};
