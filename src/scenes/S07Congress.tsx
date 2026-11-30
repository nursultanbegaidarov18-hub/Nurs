import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ArchiveLabel} from '../components/Archive';
import {PaperBackground, PaperCard} from '../components/Paper';
import {BigDate, Kicker, Title} from '../components/Type';
import {CUES_MS} from '../timeline';
import {C, SANS, SERIF} from '../theme';
import {Atmosphere, SceneProps, local} from './common';

/** Animated timeline bar: 1905 → 1913 → 1917. */
const Timeline: React.FC<{at: number}> = ({at}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - at, [0, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const pts = [
    {y: '1905', t: 'Петиция'},
    {y: '1913', t: '«Қазақ»'},
    {y: '1917', t: 'Съезд'},
  ];
  return (
    <div style={{position: 'relative', width: 820, height: 120, margin: '0 auto'}}>
      <div style={{position: 'absolute', top: 30, left: 0, height: 4, width: `${p * 100}%`, background: `linear-gradient(90deg, ${C.gold}55, ${C.gold})`}} />
      {pts.map((pt, i) => {
        const x = (i / (pts.length - 1)) * 100;
        const on = p * 100 >= x - 1;
        return (
          <div key={pt.y} style={{position: 'absolute', left: `${x}%`, top: 0, translate: '-50% 0', textAlign: 'center', opacity: on ? 1 : 0.2}}>
            <div style={{width: 24, height: 24, margin: '20px auto 10px', borderRadius: '50%', background: i === 2 ? C.goldLight : C.gold, boxShadow: i === 2 ? '0 0 20px #f0cd7a' : 'none'}} />
            <div style={{fontFamily: SERIF, fontWeight: 800, fontSize: 32, color: C.goldLight}}>{pt.y}</div>
            <div style={{fontFamily: SANS, fontSize: 24, color: C.beige}}>{pt.t}</div>
          </div>
        );
      })}
    </div>
  );
};

/** SCENE 07 — July 1917, First All-Kazakh Congress in Orenburg; the Alash party takes shape. */
export const S07Congress: React.FC<SceneProps> = ({from}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const orynbor = local(from, CUES_MS.orynbor);
  const party = local(from, CUES_MS.partiya);
  const card = spring({frame: frame - orynbor, fps, config: {damping: 20}});
  const stamp = spring({frame: frame - party, fps, config: {damping: 9, stiffness: 160}});
  return (
    <AbsoluteFill>
      <PaperBackground tone="dark" seed={71} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 230}}>
        <BigDate year={1917} fromYear={1916} delay={6} size={120} suffix="шілде" />
        <Title delay={12} size={64} weight={800} color={C.beige} style={{marginTop: 10}}>
          Бірінші жалпықазақ съезі
        </Title>
      </AbsoluteFill>
      <AbsoluteFill style={{top: 640, alignItems: 'center'}}>
        <div style={{opacity: card, translate: `0 ${(1 - card) * 50}px`, rotate: '1.5deg'}}>
          <PaperCard width={860} height={430} seed={7}>
            {/* authentic issue of «Қазақ» – published in Orenburg */}
            <Img src={staticFile('images/kazak_newspaper_1913.jpg')} style={{position: 'absolute', inset: 22, width: 816, height: 386, objectFit: 'cover', objectPosition: '50% 10%', filter: 'sepia(0.35) brightness(0.9)'}} />
            <div style={{position: 'absolute', left: 40, bottom: 36, padding: '10px 26px', background: 'rgba(30,18,9,0.85)', borderLeft: `6px solid ${C.gold}`}}>
              <div style={{fontFamily: SANS, fontSize: 24, color: C.goldLight, letterSpacing: 4}}>ҚАЛА</div>
              <div style={{fontFamily: SERIF, fontSize: 60, fontWeight: 900, color: C.beige}}>Орынбор</div>
            </div>
          </PaperCard>
        </div>
        {/* "Алаш" party stamp */}
        <div
          style={{
            position: 'absolute',
            right: 150,
            top: 330,
            opacity: Math.min(1, stamp * 1.4),
            scale: `${2 - stamp}`,
            rotate: '-12deg',
            width: 250,
            height: 250,
            borderRadius: '50%',
            border: `8px double ${C.gold}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(43,26,14,0.85)',
            boxShadow: '0 0 40px rgba(212,166,74,0.4)',
          }}
        >
          <div style={{fontFamily: SANS, fontSize: 24, letterSpacing: 4, color: C.beige}}>ПАРТИЯСЫ</div>
          <div style={{fontFamily: SERIF, fontSize: 76, fontWeight: 900, color: C.goldLight, lineHeight: 1}}>АЛАШ</div>
          <div style={{fontFamily: SANS, fontSize: 24, letterSpacing: 4, color: C.beige}}>1917</div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{top: 1095}}>
        <Kicker delay={party}>Тарихи жол</Kicker>
        <div style={{height: 10}} />
        <Timeline at={party} />
      </AbsoluteFill>
      <ArchiveLabel text="«Қазақ» · Орынбор" style={{top: 610, right: 140}} />
      <Atmosphere leak={0.3} seed="s7" />
    </AbsoluteFill>
  );
};
