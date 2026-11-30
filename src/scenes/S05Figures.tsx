import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {KenBurns, ReconstructionLabel, useDevelop} from '../components/Archive';
import {PaperBackground} from '../components/Paper';
import {Kicker, Ornament} from '../components/Type';
import {optionalAsset} from '../assets';
import {CUES_MS} from '../timeline';
import {C, SERIF} from '../theme';
import {Atmosphere, SceneProps, local} from './common';

// Left-to-right order as requested; each lights up when the narrator says the name.
const FIGURES = [
  {first: 'Ахмет', last: 'Байтұрсынұлы', cue: CUES_MS.akhmet},
  {first: 'Әлихан', last: 'Бөкейхан', cue: CUES_MS.alikhan},
  {first: 'Міржақып', last: 'Дулатұлы', cue: CUES_MS.mirzhakyp},
];

/** SCENE 05 — Alash figures with parallax and per-name soft light. */
export const S05Figures: React.FC<SceneProps> = ({from, duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const three = optionalAsset('images/three_figures');
  const dev = useDevelop(0, 40);
  const cues = FIGURES.map((f) => local(from, f.cue));
  // index of the most recently named figure
  const active = cues.reduce((acc, c, i) => (frame >= c ? i : acc), -1);
  const lastNamed = Math.max(...cues);
  const allLit = frame > lastNamed + 45;
  const par = interpolate(frame, [0, duration], [0, 1]);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: -60, translate: `${par * -30}px 0`}}>
        <PaperBackground tone="dark" seed={51} />
      </div>
      {/* photo layer (moves faster than paper → parallax) */}
      <AbsoluteFill style={{top: 470, height: 760, translate: `${par * -50}px 0`, opacity: dev.opacity, filter: dev.filter}}>
        {three ? (
          <div style={{position: 'absolute', inset: '0 60px', overflow: 'hidden', background: '#1b1008'}}>
            <Img src={staticFile(three)} style={{width: '100%', height: '100%', objectFit: 'contain', scale: `${1.02 + par * 0.06}`}} />
            {FIGURES.map((_, i) => {
              const on = frame >= cues[i] ? (active === i || allLit ? 1 : 0.25) : 0;
              const s = spring({frame: frame - cues[i], fps, config: {damping: 200}});
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: `${(i * 100) / 3}%`,
                    width: `${100 / 3}%`,
                    background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(255,215,150,0.28), rgba(0,0,0,0) 70%)',
                    opacity: on * s,
                  }}
                />
              );
            })}
            {/* darken non-active thirds */}
            {FIGURES.map((_, i) => (
              <div
                key={`d${i}`}
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: `${(i * 100) / 3}%`,
                  width: `${100 / 3}%`,
                  background: 'rgba(10,6,3,0.45)',
                  opacity: active >= 0 && active !== i && !allLit ? 1 : 0,
                }}
              />
            ))}
          </div>
        ) : (
          <>
            <KenBurns src="images/group_collage_b.png" duration={duration} from={1.55} to={1.7} objectPosition="50% 62%" imgStyle={{transformOrigin: '50% 62%'}} />
            <AbsoluteFill style={{background: 'linear-gradient(180deg, #2b1a0e 0%, rgba(43,26,14,0) 18%, rgba(43,26,14,0) 80%, #2b1a0e 100%)'}} />
          </>
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{paddingTop: 250, alignItems: 'center'}}>
        <Kicker delay={4}>Алаш қайраткерлері</Kicker>
        <div style={{height: 16}} />
        <Ornament delay={10} />
      </AbsoluteFill>
      {/* name plates, left to right */}
      <AbsoluteFill style={{width: "auto", top: 1060, left: 60, right: 120, display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start'}}>
        {FIGURES.map((f, i) => {
          const s = spring({frame: frame - cues[i], fps, config: {damping: 16, stiffness: 110}});
          const lit = active === i || allLit;
          const glow = lit ? 1 : 0.35;
          return (
            <div
              key={f.last}
              style={{
                width: 284,
                padding: '20px 8px 22px',
                textAlign: 'center',
                opacity: s * (0.45 + 0.55 * glow),
                translate: `0 ${(1 - s) * 40}px`,
                background: lit ? 'linear-gradient(180deg, rgba(212,166,74,0.30), rgba(43,26,14,0.85))' : 'rgba(30,18,9,0.75)',
                border: `2px solid ${lit ? C.gold : 'rgba(212,166,74,0.35)'}`,
                borderRadius: 10,
                boxShadow: lit ? '0 0 40px rgba(240,205,122,0.45)' : 'none',
              }}
            >
              <div style={{fontFamily: SERIF, fontSize: 38, fontWeight: 600, color: C.beige}}>{f.first}</div>
              <div style={{fontFamily: SERIF, fontSize: f.last.length > 10 ? 33 : 38, fontWeight: 800, color: lit ? C.goldLight : C.beige}}>{f.last}</div>
            </div>
          );
        })}
      </AbsoluteFill>
      {three ? null : <ReconstructionLabel style={{top: 490}} />}
      <Atmosphere leak={0.3} seed="s5" />
    </AbsoluteFill>
  );
};
