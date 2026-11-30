import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, SANS} from '../theme';

const ease = Easing.bezier(0.33, 0, 0.2, 1);

/**
 * Archive photo with Ken Burns motion. Uses objectFit "cover"/"contain" only,
 * so photos are never stretched or distorted.
 */
export const KenBurns: React.FC<{
  src: string;
  duration: number;
  from?: number;
  to?: number;
  fromX?: number;
  toX?: number;
  fromY?: number;
  toY?: number;
  fit?: 'cover' | 'contain';
  objectPosition?: string;
  style?: React.CSSProperties;
  imgStyle?: React.CSSProperties;
}> = ({src, duration, from = 1.05, to = 1.18, fromX = 0, toX = 0, fromY = 0, toY = 0, fit = 'cover', objectPosition = '50% 50%', style, imgStyle}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, Math.max(1, duration)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', ...style}}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: fit,
          objectPosition,
          scale: String(from + (to - from) * p),
          translate: `${fromX + (toX - fromX) * p}px ${fromY + (toY - fromY) * p}px`,
          ...imgStyle,
        }}
      />
    </div>
  );
};

/** "Photo developing" reveal: overexposed + blurred -> normal, with a soft wipe mask. */
export const useDevelop = (delay = 0, length = 45) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, length], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  return {
    p,
    filter: `sepia(${0.35 + 0.4 * (1 - p)}) brightness(${2.4 - 1.4 * p}) contrast(${0.6 + 0.45 * p}) blur(${(1 - p) * 8}px)`,
    opacity: interpolate(p, [0, 0.25], [0, 1], {extrapolateRight: 'clamp'}),
  };
};

/** Paper / mask reveal: a soft-edged wipe from one side. */
export const maskWipe = (p: number, dir: 'down' | 'up' | 'right' | 'left' = 'down') => {
  const pos = p * 130 - 15;
  const angle = {down: 180, up: 0, right: 90, left: 270}[dir];
  const m = `linear-gradient(${angle}deg, #000 ${pos - 15}%, transparent ${pos + 5}%)`;
  return {WebkitMaskImage: m, maskImage: m} as React.CSSProperties;
};

/** Small caption marking AI-generated / artistic images. */
export const ReconstructionLabel: React.FC<{text?: string; style?: React.CSSProperties}> = ({text = 'Көркем реконструкция', style}) => (
  <div
    style={{
      position: 'absolute',
      right: 150,
      top: 250,
      padding: '8px 16px',
      fontFamily: SANS,
      fontSize: 22,
      letterSpacing: 2,
      color: C.beige,
      background: 'rgba(20,12,6,0.6)',
      border: `1px solid ${C.gold}88`,
      borderRadius: 4,
      textTransform: 'uppercase',
      ...style,
    }}
  >
    {text}
  </div>
);

/** Source label for authentic archival material. */
export const ArchiveLabel: React.FC<{text: string; style?: React.CSSProperties}> = ({text, style}) => (
  <ReconstructionLabel text={text} style={{background: 'rgba(60,35,10,0.65)', ...style}} />
);

/** Photo with a white-bordered old print frame. */
export const PhotoPrint: React.FC<{
  src: string;
  width: number;
  height: number;
  objectPosition?: string;
  filter?: string;
  rotate?: number;
  style?: React.CSSProperties;
  zoom?: number;
}> = ({src, width, height, objectPosition = '50% 50%', filter, rotate = 0, style, zoom = 1}) => (
  <div
    style={{
      width,
      height,
      padding: 18,
      background: 'linear-gradient(150deg, #efe2c6, #cdb284)',
      boxShadow: '0 30px 70px rgba(0,0,0,0.6)',
      rotate: `${rotate}deg`,
      ...style,
    }}
  >
    <div style={{width: '100%', height: '100%', overflow: 'hidden', position: 'relative'}}>
      <Img
        src={staticFile(src)}
        style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition, filter, scale: String(zoom)}}
      />
    </div>
  </div>
);
