import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {KenBurns, PhotoPrint, ReconstructionLabel} from '../components/Archive';
import {PaperBackground} from '../components/Paper';
import {Ornament, Title} from '../components/Type';
import {optionalAsset} from '../assets';
import {CUES_MS} from '../timeline';
import {C, SERIF} from '../theme';
import {Atmosphere, SceneProps, local} from './common';

const WORDS = [
  {t: 'Елдік', cue: CUES_MS.eldik},
  {t: 'Бірлік', cue: CUES_MS.birlik},
  {t: 'Білім', cue: CUES_MS.bilim},
  {t: 'Отанға адалдық', cue: CUES_MS.otan},
];

/** Gently waving national flag (modern colour flag of Kazakhstan, source: flag-icons). */
const Flag: React.FC<{at: number}> = ({at}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - at, fps, config: {damping: 200}, durationInFrames: 40});
  const strips = 24;
  const w = 560;
  const h = 420;
  return (
    <div style={{width: w, height: h, position: 'relative', opacity: s, translate: `0 ${(1 - s) * 40}px`, filter: 'drop-shadow(0 25px 40px rgba(0,0,0,0.6))'}}>
      {new Array(strips).fill(0).map((_, i) => {
        const phase = frame / 10 - i * 0.45;
        const dy = Math.sin(phase) * 9 * (i / strips);
        const shade = 0.5 + 0.5 * Math.cos(phase);
        return (
          <div key={i} style={{position: 'absolute', left: (i * w) / strips, top: dy, width: w / strips + 1, height: h, overflow: 'hidden'}}>
            <Img src={staticFile('images/flag_kz.svg')} style={{position: 'absolute', left: -(i * w) / strips, top: 0, width: w, height: h}} />
            <div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${0.18 * (1 - shade)})`}} />
            <div style={{position: 'absolute', inset: 0, background: `rgba(255,255,255,${0.1 * shade})`}} />
          </div>
        );
      })}
    </div>
  );
};

/** SCENE 14 — Historical legacy: «АЛАШ МҰРАСЫ», four values, flag, final line, optional emblem. */
export const S14Legacy: React.FC<SceneProps> = ({from, duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const emblem = optionalAsset('images/emblem');
  const oshpes = local(from, CUES_MS.oshpes);
  const muras = local(from, CUES_MS.muras);
  const finalAt = Math.min(local(from, CUES_MS.last), duration - 45);
  const partA = interpolate(frame, [muras - 15, muras + 5], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const warm = interpolate(frame, [0, 40], [0.9, 0], {extrapolateRight: 'clamp'}); // colour returns after the dark scenes
  const finalIn = spring({frame: frame - finalAt, fps, config: {damping: 200}});
  return (
    <AbsoluteFill style={{filter: `grayscale(${warm})`}}>
      <PaperBackground tone="dark" seed={141} />
      {/* steppe at dawn (artistic reconstruction) */}
      <AbsoluteFill style={{top: 1000, height: 920, opacity: 0.85}}>
        <KenBurns src="images/group_collage_a.png" duration={duration} from={1.45} to={1.55} objectPosition="50% 100%" imgStyle={{transformOrigin: '50% 100%'}} fromX={-20} toX={20} />
        <AbsoluteFill style={{background: 'linear-gradient(180deg, #2b1a0e 0%, rgba(43,26,14,0) 35%, rgba(18,10,4,0.65) 100%)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 18%, rgba(255,200,120,0.35), rgba(0,0,0,0) 50%)'}} />

      {/* PART A — idea leaves an indelible mark */}
      <AbsoluteFill style={{opacity: partA}}>
        <AbsoluteFill style={{top: 250, alignItems: 'center'}}>
          <PhotoPrint src="images/group_collage_b.png" width={760} height={560} objectPosition="50% 58%" rotate={-1.5} filter="sepia(0.4)" />
        </AbsoluteFill>
        <AbsoluteFill style={{top: 900, alignItems: 'center'}}>
          <Ornament delay={oshpes - 8} />
          <div style={{height: 16}} />
          <Title delay={oshpes} size={60} weight={700} color={C.goldLight} style={{fontStyle: 'italic', padding: '0 20px'}}>
            Алаш мұрасы — ұлт тарихындағы өшпес із
          </Title>
        </AbsoluteFill>
        <ReconstructionLabel style={{top: 280, right: 190}} />
      </AbsoluteFill>

      {/* PART B — «АЛАШ МҰРАСЫ» + values + flag */}
      <AbsoluteFill style={{opacity: 1 - partA}}>
        <AbsoluteFill style={{top: 230, alignItems: 'center'}}>
          <div style={{scale: '0.62', transformOrigin: '50% 0%'}}>
            <Flag at={muras} />
          </div>
        </AbsoluteFill>
        <AbsoluteFill style={{top: 520, alignItems: 'center'}}>
          <Title delay={muras} size={104} weight={900} color={C.goldLight} style={{letterSpacing: 8}}>
            АЛАШ МҰРАСЫ
          </Title>
          <div style={{height: 14}} />
          <Ornament delay={muras + 6} width={520} />
        </AbsoluteFill>
        <AbsoluteFill style={{top: 720, alignItems: 'center', display: 'flex', flexDirection: 'column', gap: 10}}>
          {WORDS.map((w) => {
            const at = local(from, w.cue);
            const s = spring({frame: frame - at, fps, config: {damping: 15, stiffness: 120}});
            const glow = interpolate(frame - at, [0, 8, 30], [0, 1, 0.35], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            return (
              <div
                key={w.t}
                style={{
                  fontFamily: SERIF,
                  fontWeight: 800,
                  fontSize: 72,
                  color: C.beige,
                  opacity: s,
                  scale: `${0.85 + 0.15 * s}`,
                  textShadow: `0 0 ${30 * glow}px rgba(240,205,122,${glow}), 0 4px 14px rgba(0,0,0,0.8)`,
                }}
              >
                {w.t}
              </div>
            );
          })}
        </AbsoluteFill>
      </AbsoluteFill>

      {/* FINAL — closing line (+ emblem if supplied) */}
      <AbsoluteFill style={{top: 1130, alignItems: 'center', opacity: finalIn, translate: `0 ${(1 - finalIn) * 20}px`}}>
        <div style={{padding: '18px 34px', background: 'rgba(20,12,6,0.72)', border: `2px solid ${C.gold}`, borderRadius: 10, maxWidth: 860}}>
          <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 46, textAlign: 'center', color: C.goldLight, lineHeight: 1.25}}>
            Алаш мұрасы — ұлт тарихындағы өшпес із
          </div>
        </div>
        {emblem ? <Img src={staticFile(emblem)} style={{marginTop: 24, height: 130, objectFit: 'contain'}} /> : null}
      </AbsoluteFill>
      <Atmosphere leak={0.35} seed="s14" />
    </AbsoluteFill>
  );
};
