import {getStaticFiles, staticFile} from 'remotion';

/**
 * Optional assets: drop a file into public/ with one of these base names and
 * re-render; the scene switches from its fallback design to your file.
 *   images/three_figures.(jpg|png)   – archival photo of Bаitursynuly, Bokeikhan, Dulatuly
 *   images/petition.(jpg|png)        – photo of the 1905 Karkaraly petition manuscript
 *   images/revolution.(jpg|png)      – archival photo of the February Revolution 1917
 *   images/emblem.(png|svg)          – ВТШ Актобе emblem
 *   audio/music.mp3                  – licensed instrumental music (replaces the generated pad)
 */
export const optionalAsset = (base: string): string | null => {
  const f = getStaticFiles().find((s) => s.name.replace(/\.[a-z0-9]+$/i, '') === base);
  return f ? f.name : null;
};

export const src = (name: string) => staticFile(name);
