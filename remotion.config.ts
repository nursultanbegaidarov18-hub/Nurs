import {Config} from '@remotion/cli/config';
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setOverwriteOutput(true);
// Standard limited-range yuv420p so the MP4 plays on phones / Instagram
Config.setPixelFormat('yuv420p');
Config.setColorSpace('bt709');
Config.setBrowserExecutable('/opt/pw-browsers/chromium');
