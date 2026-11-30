import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {ArchiveLabel, KenBurns, ReconstructionLabel, useDevelop} from '../components/Archive';
import {FilmFlicker} from '../components/Overlays';
import {PaperBackground} from '../components/Paper';
import {BigDate, Ornament, Title} from '../components/Type';
import {optionalAsset} from '../assets';
import {CUES_MS} from '../timeline';
import {C} from '../theme';
import {Atmosphere, SceneProps, local} from './common';

/** SCENE 06 — 1917, February Revolution: old-film look, slow camera, date animation. */
export const S06Revolution: React.FC<SceneProps> = ({from, duration}) => {
  const frame = useCurrentFrame();
  const rev = optionalAsset('images/revolution');
  const dev = useDevelop(6, 40);
  const patsha = local(from, CUES_MS.patsha);
  const avto = local(from, CUES_MS.avtonomiya);
  const jitter = Math.sin(frame * 1.7) * 1.2;
  const fall = interpolate(frame, [patsha, patsha + 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#0e0905'}}>
      <PaperBackground tone="dark" seed={61} />
      {/* film frame */}
      <AbsoluteFill style={{width: "auto", top: 600, height: 560, left: 40, right: 40, translate: `0 ${jitter}px`, opacity: dev.opacity, filter: `${dev.filter} grayscale(0.5)`}}>
        <div style={{position: 'absolute', inset: 0, overflow: 'hidden', border: '14px solid #0b0704', boxShadow: '0 30px 60px rgba(0,0,0,0.7)'}}>
          {rev ? (
            <KenBurns src={rev} duration={duration} from={1.05} to={1.18} fromX={-20} toX={20} />
          ) : (
            <KenBurns src="images/group_collage_a.png" duration={duration} from={1.7} to={1.85} objectPosition="50% 0%" imgStyle={{transformOrigin: '72% 10%'}} fromX={20} toX={-20} />
          )}
          <FilmFlicker intensity={1} />
        </div>
        {/* sprocket holes */}
        {[0, 1].map((side) => (
          <div key={side} style={{position: 'absolute', top: 0, bottom: 0, [side ? 'right' : 'left']: -34, width: 22, backgroundImage: 'repeating-linear-gradient(180deg, transparent 0 18px, rgba(230,210,170,0.5) 18px 34px)'}} />
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 240}}>
        <BigDate year={1917} fromYear={1913} delay={8} size={150} />
        <Title delay={14} size={70} weight={800} color={C.beige} style={{marginTop: 6}}>
          Ақпан революциясы
        </Title>
      </AbsoluteFill>
      {/* "fall of the tsarist power" caption over the film frame */}
      <AbsoluteFill style={{top: 1190, alignItems: 'center'}}>
        <div style={{opacity: fall * interpolate(frame, [avto, avto + 15], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          <Title size={44} weight={600} color={C.goldLight} font="sans" upper style={{letterSpacing: 5}}>
            Патша билігі құлады
          </Title>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{top: 1190, alignItems: 'center'}}>
        <div style={{opacity: interpolate(frame, [avto, avto + 15], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          <Title size={44} weight={600} color={C.goldLight} font="sans" upper style={{letterSpacing: 5}}>
            Ұлттық автономия мүмкіндігі
          </Title>
          <div style={{height: 14}} />
          <Ornament delay={avto + 6} />
        </div>
      </AbsoluteFill>
      {rev ? <ArchiveLabel text="Архив фотосы" style={{top: 630, right: 160}} /> : <ReconstructionLabel style={{top: 630, right: 160}} />}
      <Atmosphere leak={0.2} seed="s6" dust={0.8} />
    </AbsoluteFill>
  );
};
