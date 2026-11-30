import React from 'react';
import {AbsoluteFill} from 'remotion';
import {msToFrame} from '../timeline';
import {Dust, FilmGrain, LightLeak, Vignette} from '../components/Overlays';

export type SceneProps = {from: number; duration: number};

/** Converts an absolute narration time (ms) to a frame local to the scene. */
export const local = (from: number, ms: number) => msToFrame(ms) - from;

export const Atmosphere: React.FC<{leak?: number; dust?: number; seed?: string}> = ({leak = 0.3, dust = 0.7, seed = 'd'}) => (
  <>
    <LightLeak opacity={leak} />
    <Dust opacity={dust} seed={seed} />
    <Vignette />
    <FilmGrain />
  </>
);

export const Center: React.FC<{children: React.ReactNode; top?: number; style?: React.CSSProperties}> = ({children, top, style}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: top === undefined ? 'center' : 'flex-start', paddingTop: top, paddingLeft: 70, paddingRight: 130, ...style}}>
    <div style={{width: '100%'}}>{children}</div>
  </AbsoluteFill>
);
