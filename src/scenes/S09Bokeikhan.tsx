import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ReconstructionLabel, useDevelop} from '../components/Archive';
import {PaperBackground} from '../components/Paper';
import {Ornament, Title} from '../components/Type';
import {CUES_MS} from '../timeline';
import {C} from '../theme';
import {Atmosphere, SceneProps, local} from './common';

/** SCENE 09 — Alikhan Bokeikhan, chairman of the Alashorda government. Soft back-light + depth. */
export const S09Bokeikhan: React.FC<SceneProps> = ({from, duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dev = useDevelop(4, 36);
  const name = local(from, CUES_MS.bokeikhan2);
  const toraga = local(from, CUES_MS.toraga);
  const z = interpolate(frame, [0, duration], [1, 1.07]);
  const glow = 0.55 + 0.15 * Math.sin(frame / 18);
  const nameIn = spring({frame: frame - name, fps, config: {damping: 200}});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: -40, translate: `${interpolate(frame, [0, duration], [10, -10])}px 0`}}>
        <PaperBackground tone="dark" seed={91} />
      </div>
      {/* back light */}
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 38%, rgba(255,205,130,${glow}) 0%, rgba(212,166,74,0.15) 28%, rgba(0,0,0,0) 52%)`}} />
      <AbsoluteFill style={{alignItems: 'center', top: 230}}>
        <div style={{width: 600, height: 1066, scale: `${z}`, padding: 14, background: 'linear-gradient(150deg,#e9d8b4,#b99764)', boxShadow: '0 40px 90px rgba(0,0,0,0.75)', opacity: dev.opacity}}>
          {/* 941×1672 source shown at its own aspect ratio (no stretching) */}
          <Img src={staticFile('images/portrait_bokeikhan.png')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: dev.filter}} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(18,10,4,0.92) 72%)'}} />
      <AbsoluteFill style={{top: 1010, alignItems: 'center', opacity: nameIn}}>
        <Ornament delay={name} />
        <div style={{height: 14}} />
        <Title delay={name} size={92} weight={900} color={C.goldLight}>
          Әлихан Бөкейхан
        </Title>
        <div style={{height: 10}} />
        <Title delay={Math.max(toraga, name + 8)} size={46} weight={600} color={C.beige} style={{fontStyle: 'italic'}}>
          Алашорда үкіметінің төрағасы
        </Title>
      </AbsoluteFill>
      <ReconstructionLabel text="Өңделген портрет" style={{top: 260, right: 240}} />
      <Atmosphere leak={0.25} seed="s9" />
    </AbsoluteFill>
  );
};
