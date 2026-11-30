import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {IconBook, IconGov, IconLand, IconScales} from '../components/Icons';
import {PaperBackground} from '../components/Paper';
import {Kicker, Ornament, Title} from '../components/Type';
import {CUES_MS} from '../timeline';
import {C, SERIF} from '../theme';
import {Atmosphere, SceneProps, local} from './common';

const GOALS = [
  {n: '01', t: 'Жер тұтастығы', Icon: IconLand, cue: CUES_MS.g1},
  {n: '02', t: 'Ұлттық басқару', Icon: IconGov, cue: CUES_MS.g2},
  {n: '03', t: 'Білім және ғылым', Icon: IconBook, cue: CUES_MS.g3},
  {n: '04', t: 'Халықтың құқықтары', Icon: IconScales, cue: CUES_MS.g4},
];

/** SCENE 11 — Goals of Alashorda: four blocks, each appears with the narrator's words. */
export const S11Goals: React.FC<SceneProps> = ({from}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cues = GOALS.map((g) => local(from, g.cue));
  const active = cues.reduce((a, c, i) => (frame >= c ? i : a), -1);
  return (
    <AbsoluteFill>
      <PaperBackground tone="dark" seed={111} />
      <AbsoluteFill style={{paddingTop: 230, alignItems: 'center'}}>
        <Kicker delay={4}>Басты мақсаттар</Kicker>
        <div style={{height: 12}} />
        <Title delay={8} size={76} weight={800} color={C.beige}>
          Алашорданың мақсаты
        </Title>
        <div style={{height: 14}} />
        <Ornament delay={12} />
      </AbsoluteFill>
      <AbsoluteFill style={{width: "auto", top: 520, left: 80, right: 140, display: 'flex', flexDirection: 'column', gap: 22}}>
        {GOALS.map((g, i) => {
          const s = spring({frame: frame - cues[i], fps, config: {damping: 18, stiffness: 120}});
          const isActive = active === i;
          return (
            <div
              key={g.n}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                height: 160,
                padding: '0 30px',
                opacity: s,
                translate: `${(1 - s) * 80}px 0`,
                background: isActive
                  ? 'linear-gradient(90deg, rgba(212,166,74,0.30), rgba(43,26,14,0.75))'
                  : 'linear-gradient(90deg, rgba(239,224,194,0.10), rgba(43,26,14,0.6))',
                borderLeft: `8px solid ${isActive ? C.goldLight : C.gold}`,
                borderRadius: 8,
                boxShadow: isActive ? '0 0 40px rgba(240,205,122,0.25)' : '0 10px 30px rgba(0,0,0,0.35)',
              }}
            >
              <div style={{fontFamily: SERIF, fontSize: 56, fontWeight: 900, color: C.gold, width: 86}}>{g.n}</div>
              <g.Icon size={96} color={isActive ? C.goldLight : C.gold} />
              <div style={{fontFamily: SERIF, fontSize: 50, fontWeight: 700, color: C.beige, flex: 1, lineHeight: 1.1}}>{g.t}</div>
            </div>
          );
        })}
      </AbsoluteFill>
      <Atmosphere leak={0.2} seed="s11" dust={0.5} />
    </AbsoluteFill>
  );
};
