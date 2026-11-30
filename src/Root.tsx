import React from 'react';
import {Composition, staticFile} from 'remotion';
import {getAudioDurationInSeconds} from '@remotion/media-utils';
import {Alashorda} from './Alashorda';
import {FPS, WIDTH, HEIGHT} from './theme';

// Fallback only; the real duration is measured from the narration file below.
const FALLBACK_AUDIO_SECONDS = 120.19;

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Alashorda"
    component={Alashorda}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
    durationInFrames={Math.ceil(FALLBACK_AUDIO_SECONDS * FPS)}
    calculateMetadata={async () => {
      const audioDuration = await getAudioDurationInSeconds(staticFile('audio/voice.mp3'));
      // Video length strictly follows the ElevenLabs narration
      return {durationInFrames: Math.ceil(audioDuration * FPS)};
    }}
  />
);
