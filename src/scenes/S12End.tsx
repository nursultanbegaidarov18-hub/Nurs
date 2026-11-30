import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {ArchiveLabel, KenBurns, PhotoPrint} from '../components/Archive';
import {FilmFlicker} from '../components/Overlays';
import {PaperBackground} from '../components/Paper';
import {BigDate, Title} from '../components/Type';
import {CUES_MS} from '../timeline';
import {C} from '../theme';
import {Atmosphere, SceneProps, local} from './common';

/**
 * SCENE 12 — 1920, the Alashorda government's activity is halted.
 * Warm palette gradually drains to near black-and-white; slow fade, dramatic light.
 */
export const S12End: React.FC<SceneProps> = ({from, duration}) => {
  const frame = useCurrentFrame();
  const y1920 = local(from, CUES_MS.y1920);
  const stop = local(from, CUES_MS.toqtatyldy);
  // 0 = warm sepia, 1 = cold, almost monochrome
  const drain = interpolate(frame, [0, y1920 + 20], [0, 1], {extrapolateRight: 'clamp'});
  const docsOut = interpolate(frame, [stop + 20, duration], [1, 0.35], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const dark = interpolate(frame, [stop, duration], [0, 0.45], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{filter: `grayscale(${0.15 + 0.8 * drain}) sepia(${0.5 * (1 - drain)}) contrast(${1 + 0.15 * drain})`}}>
      <PaperBackground tone="dark" seed={121} />
      {/* archival materials: the authentic newspaper and the group reconstruction */}
      <AbsoluteFill style={{top: 600, opacity: docsOut}}>
        <div style={{position: 'absolute', left: 90, top: 30, rotate: '-5deg'}}>
          <PhotoPrint src="images/kazak_newspaper_1913.jpg" width={560} height={450} objectPosition="50% 30%" />
        </div>
        <div style={{position: 'absolute', right: 140, top: 200, rotate: '4deg'}}>
          <PhotoPrint src="images/group_collage_a.png" width={420} height={460} objectPosition="50% 55%" />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: 0.25}}>
        <KenBurns src="images/newspaper_still_life.png" duration={duration} from={1.1} to={1.25} imgStyle={{filter: 'blur(14px)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 30%, rgba(0,0,0,0) 0%, rgba(0,0,0,${0.35 + dark}) 70%)`}} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 250}}>
        <BigDate year={1920} fromYear={1917} delay={y1920} size={160} />
        <div style={{height: 20}} />
        <Title delay={stop - 20} size={60} weight={700} color={C.beige} style={{opacity: interpolate(frame, [duration - 25, duration], [1, 0.4], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          Алашорда үкіметінің қызметі тоқтатылды
        </Title>
      </AbsoluteFill>
      <ArchiveLabel text="Архив материалдары" style={{top: 1120, right: 150}} />
      <FilmFlicker intensity={0.6} />
      <Atmosphere leak={0.12 * (1 - drain)} seed="s12" dust={0.5} />
    </AbsoluteFill>
  );
};
