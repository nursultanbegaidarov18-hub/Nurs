import {cueMs} from './captions';
import {FPS} from './theme';

export const msToFrame = (ms: number) => Math.round((ms / 1000) * FPS);

/** Frames a transition overlaps two scenes; each scene starts LEAD frames before its narration cue. */
export const TRANSITION = 16;
export const LEAD = TRANSITION / 2;

/**
 * Scene cues: the exact moment the narrator starts talking about each event,
 * looked up in public/captions.json (forced-aligned ElevenLabs narration).
 */
export const SCENE_CUES_MS = {
  s01: 0, //                                  «Алашорда — қазақ зиялыларының…»
  s02: cueMs('хх'), //                        «ХХ ғасырдың басы»
  s03: cueMs('1905'), //                      «1905 жылы Қарқаралы петициясы…»
  s04: cueMs('1913'), //                      «1913 жылы «Қазақ» газеті…»
  s05: cueMs('әлихан', 30000), //             «Әлихан Бөкейхан, Ахмет Байтұрсынұлы…»
  s06: cueMs('1917'), //                      «1917 жыл. Ресейде патша билігі…»
  s07: cueMs('сол', 48000), //                «Сол жылдың шілдесінде Орынборда…»
  s08: cueMs('ал', 55000), //                 «Ал желтоқсан айында…»
  s09: cueMs('оның', 65000), //               «Оның төрағасы болып Әлихан Бөкейхан…»
  s10: cueMs('үкімет', 69000), //             «Үкімет 25 мүшеден…»
  s11: cueMs('алашорданың'), //               «Алашорданың басты мақсаты…»
  s12: cueMs('алайда'), //                    «Алайда азамат соғысы… 1920 жылы…»
  s13: cueMs('кейін', 97000), //              «Кейін Алаш қайраткерлерінің…»
  s14: cueMs('алашорда', 102500), //          «…өшпес із қалдырды. Алаш мұрасы…»
};

/** Keyword cues used inside scenes (all from the real word timings). */
export const CUES_MS = {
  zher: cueMs('жер', 8000),
  sayasi: cueMs('саяси', 11000),
  kuresk: cueMs('осындай', 13000),
  karkaraly: cueMs('қарқаралы'),
  gazet: cueMs('газеті'),
  alikhan: cueMs('әлихан', 30000),
  akhmet: cueMs('ахмет'),
  mirzhakyp: cueMs('міржақып'),
  patsha: cueMs('патша'),
  avtonomiya: cueMs('автономия', 44000),
  orynbor: cueMs('орынборда'),
  partiya: cueMs('алаш', 53000),
  zheltoksan: cueMs('желтоқсан'),
  ekinshi: cueMs('екінші'),
  alashordaGov: cueMs('алашорда', 63000),
  toraga: cueMs('төрағасы'),
  bokeikhan2: cueMs('әлихан', 66000),
  n25: cueMs('25'),
  n10: cueMs('он', 72000),
  g1: cueMs('қазақ', 76000),
  g2: cueMs('ұлттық', 79000),
  g3: cueMs('білім', 81000),
  g4: cueMs('халықтың', 83000),
  y1920: cueMs('1920'),
  toqtatyldy: cueMs('тоқтатылды'),
  qugyn: cueMs('қуғынсүргінге'),
  oshpes: cueMs('өшпес'),
  muras: cueMs('мұрасы'),
  eldik: cueMs('елдіктің'),
  birlik: cueMs('бірліктің'),
  bilim: cueMs('білімнің'),
  otan: cueMs('отанға'),
  last: cueMs('үлгісі'),
};
