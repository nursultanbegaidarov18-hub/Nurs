import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ArchiveLabel, maskWipe, useDevelop} from '../components/Archive';
import {PaperBackground, PaperCard} from '../components/Paper';
import {BigDate, Ornament, Title} from '../components/Type';
import {optionalAsset} from '../assets';
import {CUES_MS} from '../timeline';
import {cueMs} from '../captions';
import {C, SANS, SERIF} from '../theme';
import {Atmosphere, SceneProps, local} from './common';

const DEMANDS = ['Жер', 'Тіл', 'Дін', 'Саяси құқықтар'];
// each demand appears when the narrator says it
const DEMAND_CUES = [cueMs('жерін', 22000), cueMs('тілін', 22000), cueMs('дінін', 22000), cueMs('саяси', 25000)];

/**
 * SCENE 03 — 1905, Karkaraly petition.
 * If public/images/petition.* exists the real manuscript is shown (paper unfold + push-in).
 * Otherwise a blank aged sheet is used — no invented document text is ever drawn.
 */
export const S03Petition: React.FC<SceneProps> = ({from, duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const doc = optionalAsset('images/petition');
  const unfold = spring({frame: frame - 6, fps, config: {damping: 200}, durationInFrames: 40});
  const zoom = interpolate(frame, [0, duration], [1, 1.12]);
  const dev = useDevelop(10, 40);
  const kar = local(from, CUES_MS.karkaraly);
  const demandsAt = local(from, DEMAND_CUES[0]);
  return (
    <AbsoluteFill>
      <PaperBackground tone="dark" seed={31} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 230}}>
        <BigDate year={1905} fromYear={1895} delay={8} size={150} />
        <div style={{height: 10}} />
        <Title delay={kar} size={74} weight={800} color={C.beige}>
          Қарқаралы петициясы
        </Title>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', top: 640}}>
        <div style={{scale: `${zoom}`, rotate: '-2deg', transformOrigin: '50% 30%'}}>
          <div style={{scale: `1 ${unfold}`, transformOrigin: '50% 0%', ...maskWipe(unfold, 'down')}}>
            {doc ? (
              <div style={{width: 820, height: 640, padding: 16, background: '#e8d5ae', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
                <Img src={staticFile(doc)} style={{width: '100%', height: '100%', objectFit: 'contain', filter: dev.filter, opacity: dev.opacity}} />
              </div>
            ) : (
              <PaperCard width={820} height={600} seed={5}>
                {/* ruled lines only – deliberately no fake handwriting */}
                <div style={{position: 'absolute', inset: '70px 60px', backgroundImage: 'repeating-linear-gradient(180deg, transparent 0 46px, rgba(90,55,25,0.22) 46px 48px)'}} />
                <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18}}>
                  <div style={{fontFamily: SERIF, fontSize: 40, color: C.ink, fontWeight: 700, letterSpacing: 4}}>ПЕТИЦИЯ</div>
                  <div style={{fontFamily: SANS, fontSize: 28, color: '#5a3a1c', letterSpacing: 2}}>Қарқаралы · 1905</div>
                  <div style={{marginTop: 30, display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', width: 640}}>
                    {DEMANDS.map((d, i) => {
                      const s = spring({frame: frame - local(from, DEMAND_CUES[i]), fps, config: {damping: 16}});
                      return (
                        <div key={d} style={{opacity: s, scale: `${0.8 + 0.2 * s}`, padding: '12px 26px', border: `3px solid ${C.sepia}`, color: C.sepia, fontFamily: SERIF, fontWeight: 700, fontSize: 36, borderRadius: 6}}>
                          {d}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </PaperCard>
            )}
          </div>
        </div>
        <div style={{height: 40}} />
        <Ornament delay={demandsAt} />
      </AbsoluteFill>
      {doc ? <ArchiveLabel text="Архив құжаты" /> : null}
      <Atmosphere leak={0.3} seed="s3" />
    </AbsoluteFill>
  );
};
