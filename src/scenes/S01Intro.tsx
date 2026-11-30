import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {KenBurns, ReconstructionLabel, maskWipe, useDevelop} from '../components/Archive';
import {PaperBackground} from '../components/Paper';
import {Ornament, Title} from '../components/Type';
import {optionalAsset} from '../assets';
import {C} from '../theme';
import {Atmosphere, SceneProps} from './common';

/** SCENE 01 — Intro: photo develops on old paper, slow push-in, title. */
export const S01Intro: React.FC<SceneProps> = ({duration}) => {
  const frame = useCurrentFrame();
  const three = optionalAsset('images/three_figures');
  const dev = useDevelop(4, 50);
  const wipe = interpolate(frame, [0, 40], [0, 1], {extrapolateRight: 'clamp'});
  const titleSpacing = interpolate(frame, [20, 90], [40, 14], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <PaperBackground tone="dark" seed={11} />
      <AbsoluteFill style={{...maskWipe(wipe, 'down'), opacity: dev.opacity, filter: dev.filter}}>
        {three ? (
          <KenBurns src={three} duration={duration} from={1.0} to={1.12} fit="contain" />
        ) : (
          <KenBurns src="images/group_collage_b.png" duration={duration} from={1.08} to={1.2} fromY={40} toY={-20} />
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,12,6,0.85) 0%, rgba(20,12,6,0.15) 30%, rgba(20,12,6,0) 55%, rgba(20,12,6,0.7) 100%)'}} />
      <AbsoluteFill style={{paddingTop: 300, alignItems: 'center'}}>
        <Title delay={18} size={124} weight={900} color={C.goldLight} style={{letterSpacing: titleSpacing, paddingLeft: titleSpacing}}>
          АЛАШОРДА
        </Title>
        <div style={{height: 22}} />
        <Ornament delay={32} />
        <div style={{height: 22}} />
        <Title delay={38} size={56} weight={600} color={C.beige} style={{fontStyle: 'italic'}}>
          Ұлттық мемлекеттілік идеясы
        </Title>
      </AbsoluteFill>
      {three ? null : <ReconstructionLabel style={{top: 'auto', bottom: 690, right: 150}} />}
      <Atmosphere leak={0.4} seed="s1" />
    </AbsoluteFill>
  );
};
