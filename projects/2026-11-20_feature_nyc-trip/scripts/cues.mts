// Transition SFX cues from the timeline: node scripts/cues.mts > docs/sfx.json
// @ts-expect-error node runs the .ts file directly
import { SHOTS } from '../src/timeline.ts';
const cues = SHOTS.flatMap((s) => {
  if (typeof s.tr === 'object') return [{ t: s.t - 0.14, type: 'whoosh', gain: 0.5, len: 0.3 }];
  if (s.tr === 'zoom') return [{ t: s.t, type: 'riser', gain: 0.35, len: 0.25 }, { t: s.t, type: 'thump', gain: 0.45 }];
  if (s.tr === 'portal' || s.tr === 'spin') return [{ t: s.t - 0.3, type: 'swish', gain: 0.3, len: 0.45 }];
  if (s.tr === 'pull') return [{ t: s.t, type: 'swish', gain: 0.25, len: 0.45 }];
  if (s.tr === 'bleed') return [{ t: s.t - 0.3, type: 'swish', gain: 0.15, len: 0.6 }];
  if (s.tr === 'leak') return [{ t: s.t - 0.4, type: 'swish', gain: 0.3, len: 0.8 }];
  return [];
});
console.log(JSON.stringify(cues, null, 1));
