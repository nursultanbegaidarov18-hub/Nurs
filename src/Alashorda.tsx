import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useVideoConfig} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {wipe} from '@remotion/transitions/wipe';
import {Subtitles} from './components/Subtitles';
import {optionalAsset} from './assets';
import {LEAD, SCENE_CUES_MS, TRANSITION, msToFrame} from './timeline';
import {SceneProps} from './scenes/common';
import {S01Intro} from './scenes/S01Intro';
import {S02Century} from './scenes/S02Century';
import {S03Petition} from './scenes/S03Petition';
import {S04Newspaper} from './scenes/S04Newspaper';
import {S05Figures} from './scenes/S05Figures';
import {S06Revolution} from './scenes/S06Revolution';
import {S07Congress} from './scenes/S07Congress';
import {S08Alashorda} from './scenes/S08Alashorda';
import {S09Bokeikhan} from './scenes/S09Bokeikhan';
import {S10Government} from './scenes/S10Government';
import {S11Goals} from './scenes/S11Goals';
import {S12End} from './scenes/S12End';
import {S13Repression} from './scenes/S13Repression';
import {S14Legacy} from './scenes/S14Legacy';
import {C} from './theme';

type SceneDef = {key: keyof typeof SCENE_CUES_MS; C: React.FC<SceneProps>; enter: 'fade' | 'wipe'; sfx?: 'paper' | 'whoosh'};

const SCENES: SceneDef[] = [
  {key: 's01', C: S01Intro, enter: 'fade'},
  {key: 's02', C: S02Century, enter: 'fade', sfx: 'whoosh'},
  {key: 's03', C: S03Petition, enter: 'wipe', sfx: 'paper'},
  {key: 's04', C: S04Newspaper, enter: 'wipe', sfx: 'paper'},
  {key: 's05', C: S05Figures, enter: 'fade', sfx: 'whoosh'},
  {key: 's06', C: S06Revolution, enter: 'fade', sfx: 'whoosh'},
  {key: 's07', C: S07Congress, enter: 'wipe', sfx: 'paper'},
  {key: 's08', C: S08Alashorda, enter: 'fade', sfx: 'whoosh'},
  {key: 's09', C: S09Bokeikhan, enter: 'fade', sfx: 'whoosh'},
  {key: 's10', C: S10Government, enter: 'wipe', sfx: 'paper'},
  {key: 's11', C: S11Goals, enter: 'wipe', sfx: 'paper'},
  {key: 's12', C: S12End, enter: 'fade', sfx: 'whoosh'},
  {key: 's13', C: S13Repression, enter: 'fade'},
  {key: 's14', C: S14Legacy, enter: 'fade', sfx: 'whoosh'},
];

export const Alashorda: React.FC = () => {
  const {durationInFrames} = useVideoConfig();
  // Each scene starts LEAD frames before the narrator begins its topic, so the transition
  // is centred on the spoken cue. Durations include the TRANSITION overlap.
  const starts = SCENES.map((s, i) => (i === 0 ? 0 : msToFrame(SCENE_CUES_MS[s.key]) - LEAD));
  const durations = starts.map((st, i) => (i < starts.length - 1 ? starts[i + 1] - st + TRANSITION : durationInFrames - st));
  const music = optionalAsset('audio/music') ?? 'audio/pad.mp3';
  return (
    <AbsoluteFill style={{background: C.black}}>
      <TransitionSeries>
        {SCENES.map((s, i) => {
          const Scene = s.C;
          return (
            <React.Fragment key={s.key}>
              {i > 0 ? (
                <TransitionSeries.Transition
                  presentation={(s.enter === 'wipe' ? wipe({direction: 'from-right'}) : fade()) as ReturnType<typeof fade>}
                  timing={linearTiming({durationInFrames: TRANSITION})}
                />
              ) : null}
              <TransitionSeries.Sequence durationInFrames={durations[i]}>
                <Scene from={starts[i]} duration={durations[i]} />
              </TransitionSeries.Sequence>
            </React.Fragment>
          );
        })}
      </TransitionSeries>

      <Subtitles />

      {/* Narration (ElevenLabs) – master timing source */}
      <Audio src={staticFile('audio/voice.mp3')} volume={1} />
      {/* Quiet instrumental bed, no vocals */}
      <Audio
        src={staticFile(music)}
        volume={(f) =>
          interpolate(f, [0, 45, durationInFrames - 60, durationInFrames], [0, 0.08, 0.08, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
        }
      />
      {/* Paper rustle / soft whoosh on transitions, kept well under the voice */}
      {SCENES.map((s, i) =>
        s.sfx ? (
          <Sequence key={`sfx-${s.key}`} from={Math.max(0, starts[i] - 4)} durationInFrames={45} layout="none">
            <Audio src={staticFile(`audio/${s.sfx}.wav`)} volume={s.sfx === 'paper' ? 0.22 : 0.12} />
          </Sequence>
        ) : null,
      )}
    </AbsoluteFill>
  );
};
