import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {KenBurns, ReconstructionLabel, maskWipe} from '../components/Archive';
import {PaperBackground} from '../components/Paper';
import {BigDate, Ornament, Title} from '../components/Type';
import {CUES_MS} from '../timeline';
import {C, SERIF} from '../theme';
import {Atmosphere, SceneProps, local} from './common';

/** SCENE 08 — December 1917, Second All-Kazakh Congress, Alash autonomy, «АЛАШОРДА ҮКІМЕТІ». */
export const S08Alashorda: React.FC<SceneProps> = ({from, duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const zhel = local(from, CUES_MS.zheltoksan);
  const ekinshi = local(from, CUES_MS.ekinshi);
  const gov = local(from, CUES_MS.alashordaGov);
  const photoIn = interpolate(frame, [ekinshi - 10, ekinshi + 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const datesOut = interpolate(frame, [gov - 12, gov + 6], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const govIn = spring({frame: frame - gov, fps, config: {damping: 200}, durationInFrames: 35});
  const flash = interpolate(frame, [gov - 4, gov + 4, gov + 30], [0, 0.55, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const spacing = interpolate(frame, [gov, gov + 60], [30, 8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill>
      <PaperBackground tone="dark" seed={81} />
      {/* assembly of Kazakh figures – AI artistic reconstruction */}
      <AbsoluteFill style={{...maskWipe(photoIn, 'up'), filter: `sepia(0.45) brightness(${0.75 - 0.25 * govIn})`}}>
        <KenBurns src="images/group_collage_a.png" duration={duration} from={1.05} to={1.2} fromY={30} toY={-30} />
        <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,12,6,0.9) 0%, rgba(20,12,6,0.2) 35%, rgba(20,12,6,0.2) 60%, rgba(20,12,6,0.85) 100%)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 240, opacity: datesOut}}>
        <BigDate year={1917} fromYear={1917} delay={4} size={120} />
        <Title delay={zhel} size={60} weight={700} color={C.goldLight} font="sans" upper style={{letterSpacing: 6, marginTop: 6}}>
          желтоқсан
        </Title>
        <div style={{height: 26}} />
        <Title delay={ekinshi} size={62} weight={800} color={C.beige}>
          Екінші жалпықазақ съезі
        </Title>
        <div style={{height: 14}} />
        <Title delay={ekinshi + 40} size={52} weight={600} color={C.goldLight} style={{fontStyle: 'italic'}}>
          Алаш автономиясы
        </Title>
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#ffe2a8', opacity: flash, mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 200, opacity: govIn, scale: `${1.15 - 0.15 * govIn}`}}>
        <Ornament delay={gov + 4} width={520} />
        <div style={{height: 26}} />
        <div
          style={{
            fontFamily: SERIF,
            fontWeight: 900,
            fontSize: 112,
            lineHeight: 1.05,
            textAlign: 'center',
            letterSpacing: spacing,
            paddingLeft: spacing,
            backgroundImage: `linear-gradient(180deg, ${C.goldLight} 0%, ${C.gold} 60%, #94692a 100%)`,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.8))',
          }}
        >
          АЛАШОРДА
          <br />
          ҮКІМЕТІ
        </div>
        <div style={{height: 26}} />
        <Ornament delay={gov + 10} width={520} />
      </AbsoluteFill>
      {photoIn > 0.3 ? <ReconstructionLabel /> : null}
      <Atmosphere leak={0.35} seed="s8" />
    </AbsoluteFill>
  );
};
