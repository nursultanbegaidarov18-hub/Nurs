import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {KenBurns, ReconstructionLabel, maskWipe} from '../components/Archive';
import {PaperBackground} from '../components/Paper';
import {Kicker, Ornament, Title} from '../components/Type';
import {CUES_MS} from '../timeline';
import {C, SERIF} from '../theme';
import {Atmosphere, SceneProps, local} from './common';

const Keyword: React.FC<{text: string; at: number; i: number}> = ({text, at, i}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - at, fps, config: {damping: 18, stiffness: 120}});
  const line = interpolate(frame - at, [4, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 26, opacity: s, translate: `${(1 - s) * -60}px 0`, marginBottom: 34}}>
      <div style={{fontFamily: SERIF, fontSize: 44, color: C.gold, fontWeight: 700, width: 70}}>0{i + 1}</div>
      <div style={{width: 6, height: 76, background: C.gold, scale: `1 ${line}`}} />
      <div style={{fontFamily: SERIF, fontSize: 70, fontWeight: 700, color: C.beige, textShadow: '0 4px 16px rgba(0,0,0,0.8)'}}>{text}</div>
    </div>
  );
};

/** SCENE 02 — Beginning of the XX century: steppe, keywords synced to narration. */
export const S02Century: React.FC<SceneProps> = ({from, duration}) => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [0, 30], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <PaperBackground tone="dark" seed={21} />
      {/* steppe band (bottom of the illustration) – artistic reconstruction */}
      <AbsoluteFill style={{...maskWipe(reveal, 'right'), filter: 'sepia(0.6) contrast(1.05)'}}>
        <KenBurns
          src="images/group_collage_a.png"
          duration={duration}
          from={1.45}
          to={1.6}
          objectPosition="50% 100%"
          style={{top: 1100, height: 820}}
          imgStyle={{transformOrigin: '50% 100%'}}
          fromX={30}
          toX={-30}
        />
        <AbsoluteFill style={{top: 1100, background: 'linear-gradient(180deg, #2b1a0e 0%, rgba(43,26,14,0) 30%, rgba(20,12,6,0) 70%, rgba(20,12,6,0.8) 100%)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{paddingTop: 260, paddingLeft: 90, paddingRight: 130}}>
        <Kicker delay={6}>Тарихи кезең</Kicker>
        <div style={{height: 18}} />
        <Title delay={LEADF} size={96} weight={900} color={C.goldLight}>
          ХХ ғасырдың басы
        </Title>
        <div style={{height: 24}} />
        <Ornament delay={20} />
        <div style={{height: 70}} />
        <div style={{paddingLeft: 30}}>
          <Keyword text="Жер мәселесі" at={local(from, CUES_MS.zher)} i={0} />
          <Keyword text="Саяси құқықтар" at={local(from, CUES_MS.sayasi)} i={1} />
          <Keyword text="Ұлттық бірлік" at={local(from, CUES_MS.kuresk)} i={2} />
        </div>
      </AbsoluteFill>
      <ReconstructionLabel style={{top: 1130}} />
      <Atmosphere leak={0.25} seed="s2" />
    </AbsoluteFill>
  );
};
const LEADF = 8;
