import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {PhotoPrint, ReconstructionLabel} from '../components/Archive';
import {PaperBackground} from '../components/Paper';
import {Ornament, Title} from '../components/Type';
import {optionalAsset} from '../assets';
import {CUES_MS} from '../timeline';
import {C} from '../theme';
import {Atmosphere, SceneProps, local} from './common';

/** SCENE 13 — Political repression. Calm, tragic: portraits only, no invented events. */
export const S13Repression: React.FC<SceneProps> = ({from, duration}) => {
  const frame = useCurrentFrame();
  const three = optionalAsset('images/three_figures');
  const q = local(from, CUES_MS.qugyn);
  const z = interpolate(frame, [0, duration], [1, 1.06]);
  const fade = interpolate(frame, [0, 30], [0, 1], {extrapolateRight: 'clamp'});
  const candle = 0.35 + 0.08 * Math.sin(frame / 7) + 0.05 * Math.sin(frame / 3.3);
  return (
    <AbsoluteFill style={{filter: 'grayscale(0.92) contrast(1.1)', background: '#0a0705'}}>
      <PaperBackground tone="dark" seed={131} />
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, rgba(255,220,160,${candle}) 0%, rgba(0,0,0,0) 45%)`}} />
      <AbsoluteFill style={{top: 470, alignItems: 'center', opacity: fade, scale: `${z}`}}>
        <div style={{display: 'flex', gap: 30, alignItems: 'flex-start'}}>
          <PhotoPrint src="images/portrait_bokeikhan.png" width={330} height={500} objectPosition="50% 30%" rotate={-3} filter="brightness(0.85)" />
          <PhotoPrint src={three ?? 'images/group_collage_b.png'} width={470} height={500} objectPosition="50% 60%" rotate={2.5} filter="brightness(0.85)" />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.85) 100%)'}} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 250}}>
        <Title delay={Math.max(10, q - 25)} size={84} weight={800} color={C.beige}>
          Саяси қуғын-сүргін
        </Title>
        <div style={{height: 16}} />
        <Ornament delay={Math.max(16, q - 15)} />
      </AbsoluteFill>
      {three ? null : <ReconstructionLabel text="Өңделген сурет · реконструкция" style={{top: 1010, right: 150}} />}
      <Atmosphere leak={0} seed="s13" dust={0.4} />
    </AbsoluteFill>
  );
};
