import React from 'react';
import {AbsoluteFill, Img, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

/** Animated film grain made from pre-rendered noise tiles (cycled every 2 frames). */
export const FilmGrain: React.FC<{opacity?: number}> = ({opacity = 0.09}) => {
  const frame = useCurrentFrame();
  const idx = Math.floor(frame / 2) % 6;
  const ox = Math.floor(random(`gx${frame}`) * 40);
  const oy = Math.floor(random(`gy${frame}`) * 40);
  return (
    <AbsoluteFill style={{opacity, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <Img
        src={staticFile(`images/grain_${idx}.png`)}
        style={{position: 'absolute', left: -ox, top: -oy, width: 1160, height: 2000, imageRendering: 'pixelated'}}
      />
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{strength?: number}> = ({strength = 0.75}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(ellipse 75% 60% at 50% 45%, rgba(0,0,0,0) 45%, rgba(10,6,3,${strength}) 100%)`,
    }}
  />
);

/** Floating dust specks, deterministic per seed. */
export const Dust: React.FC<{count?: number; seed?: string; opacity?: number}> = ({
  count = 45,
  seed = 'dust',
  opacity = 0.7,
}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
      {new Array(count).fill(0).map((_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const size = 1.5 + r('s') * 4.5;
        const speed = 0.15 + r('v') * 0.5;
        const x = (r('x') * width + Math.sin(frame / (40 + r('p') * 60) + i) * 30) % width;
        const y = (((r('y') * height - frame * speed) % height) + height) % height;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(frame / (25 + r('t') * 40) + i));
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: '50%',
              background: '#fff3d6',
              opacity: tw * (0.3 + r('o') * 0.6),
              filter: size > 4 ? 'blur(1.5px)' : 'blur(0.5px)',
              boxShadow: '0 0 6px rgba(255,230,180,0.6)',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Slow drifting warm light leak. */
export const LightLeak: React.FC<{opacity?: number; seed?: number}> = ({opacity = 0.35, seed = 0}) => {
  const frame = useCurrentFrame();
  const x = 30 + Math.sin((frame + seed * 50) / 90) * 25;
  const y = 20 + Math.cos((frame + seed * 50) / 120) * 15;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        mixBlendMode: 'screen',
        opacity,
        background: `radial-gradient(circle at ${x}% ${y}%, rgba(255,190,110,0.55) 0%, rgba(255,150,60,0.15) 30%, rgba(0,0,0,0) 60%)`,
      }}
    />
  );
};

/** Old film flicker + vertical scratches. */
export const FilmFlicker: React.FC<{intensity?: number}> = ({intensity = 1}) => {
  const frame = useCurrentFrame();
  const flick = (random(`fl${frame}`) - 0.5) * 0.08 * intensity;
  const scratches = [0, 1, 2].map((i) => ({
    show: random(`sc${i}-${Math.floor(frame / 3)}`) > 0.55,
    x: random(`sx${i}-${Math.floor(frame / 3)}`) * 100,
  }));
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: flick > 0 ? `rgba(255,240,210,${flick})` : `rgba(0,0,0,${-flick})`}} />
      {scratches.map((s, i) =>
        s.show ? (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${s.x}%`,
              top: 0,
              bottom: 0,
              width: 1.5,
              background: 'rgba(255,245,220,0.25)',
              opacity: intensity,
            }}
          />
        ) : null,
      )}
    </AbsoluteFill>
  );
};
