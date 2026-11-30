import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ArchiveLabel, KenBurns, PhotoPrint, ReconstructionLabel} from '../components/Archive';
import {PaperBackground} from '../components/Paper';
import {BigDate, Title} from '../components/Type';
import {CUES_MS} from '../timeline';
import {C} from '../theme';
import {Atmosphere, SceneProps, local} from './common';

/**
 * SCENE 04 — 1913, «Қазақ» newspaper.
 * Authentic scan (issue №7, 1913) is the hero; the AI still-life sits blurred behind it.
 */
export const S04Newspaper: React.FC<SceneProps> = ({from, duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const slide = spring({frame: frame - 4, fps, config: {damping: 22, stiffness: 90}});
  const gz = local(from, CUES_MS.gazet);
  // push-in toward the masthead (yurt logo + title, top-right of the page)
  const z = interpolate(frame, [gz - 6, duration], [1, 1.55], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const portraits = spring({frame: frame - (duration - 40), fps, config: {damping: 200}});
  return (
    <AbsoluteFill>
      <PaperBackground tone="dark" seed={41} />
      <AbsoluteFill style={{filter: 'blur(10px) brightness(0.45) sepia(0.4)'}}>
        <KenBurns src="images/newspaper_still_life.png" duration={duration} from={1.1} to={1.2} />
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 230}}>
        <BigDate year={1913} fromYear={1905} delay={6} size={140} />
        <Title delay={gz} size={72} weight={800} color={C.beige} style={{marginTop: 8}}>
          «Қазақ» газеті
        </Title>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', top: 700}}>
        <div
          style={{
            width: 860,
            height: 660,
            overflow: 'hidden',
            boxShadow: '0 40px 80px rgba(0,0,0,0.7)',
            translate: `${(1 - slide) * 900}px 0`,
            rotate: `${(1 - slide) * 8 + 1}deg`,
            background: '#d9c49b',
          }}
        >
          <Img
            src={staticFile('images/kazak_newspaper_1913.jpg')}
            style={{width: '100%', height: '100%', objectFit: 'cover', scale: `${z}`, transformOrigin: '80% 28%', filter: 'sepia(0.25) contrast(1.05)'}}
          />
        </div>
      </AbsoluteFill>
      {/* portraits of Alash figures slide in at the end (artistic reconstruction strip) */}
      <AbsoluteFill style={{width: "auto", top: 990, left: 90, opacity: portraits, translate: `0 ${(1 - portraits) * 60}px`}}>
        <PhotoPrint src="images/group_collage_b.png" width={470} height={250} objectPosition="50% 58%" zoom={1} rotate={-3} filter="sepia(0.5)" />
      </AbsoluteFill>
      <ArchiveLabel text="Түпнұсқа · «Қазақ» №7, 1913" style={{top: 650, right: 110}} />
      {portraits > 0.5 ? <ReconstructionLabel style={{top: 1000, right: 'auto', left: 120}} /> : null}
      <Atmosphere leak={0.25} seed="s4" />
    </AbsoluteFill>
  );
};
