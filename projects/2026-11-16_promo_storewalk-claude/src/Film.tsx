import { loadFont } from '@remotion/fonts';
import { Audio } from '@remotion/media';
import { Sequence, staticFile } from 'remotion';
import { Captions, type CaptionPage } from './lib/captions';
import { Finish } from './lib/finish';
import captions from './captions.json';
import { at, font } from './tokens';
import { CARD1, HeroDemo } from './hero';
import {
  Ending, Everywhere, Introducing, Montage, NameStack, Open, OneQuestion, Orbit,
  RungCard, RungResult, Specific, Thumbnail, TypeCard, UploadProof,
} from './shots';

loadFont({ family: 'Plex', url: staticFile('fonts/ibm-plex-sans-latin-400-normal.woff2'), weight: '400' });
loadFont({ family: 'Plex', url: staticFile('fonts/ibm-plex-sans-latin-700-normal.woff2'), weight: '700' });
loadFont({ family: 'PlexMono', url: staticFile('fonts/ibm-plex-mono-latin-700-normal.woff2'), weight: '700' });

// [start beat, end beat, scene]
const SHOTS: [number, number, React.ReactNode][] = [
  [0, 8, <Open />],
  [8, 12, <Introducing />],
  [12, 20, <NameStack />],
  [20, 24, <TypeCard segs={CARD1} flipAt={38 / 30} />],
  [24, 52, <HeroDemo />],
  [52, 56, <Specific />],
  [56, 59, <RungCard connector="Like A" phrase="Competitor Check?" />],
  [59, 63, <RungResult i={0} />],
  [63, 66, <RungCard connector="Or A" phrase="Price Audit?" />],
  [66, 70, <RungResult i={1} />],
  [70, 73, <RungCard connector="Even A" phrase="Whole Channel?" />],
  [73, 76, <RungResult i={2} />],
  [76, 80, <TypeCard lead="Ultimately," segs={[{ text: 'Your Own ' }, { text: 'Shelf Search', accent: true }]} cps={36} t0={0.25} />],
  [80, 86, <Montage />],
  [86, 90, <Orbit />],
  [90, 93, <Everywhere />],
  [93, 96, <OneQuestion />],
  [96, 100, <TypeCard segs={[{ text: 'Every Upload Makes It ' }, { text: 'Richer', accent: true }]} cps={42} t0={0} />],
  [100, 108, <UploadProof />],
  [108, 124, <Ending />],
];

export const Film = ({ debugCaptions = false }: { debugCaptions?: boolean }) => (
  <Finish grain={0}>
    {SHOTS.map(([a, b, node], i) => (
      <Sequence key={i} from={at(a)} durationInFrames={at(b) - at(a)}>
        {node}
      </Sequence>
    ))}
    <Sequence from={0} durationInFrames={1}>
      <Thumbnail />
    </Sequence>
    <Captions pages={captions as CaptionPage[]} fontFamily={font.sans} backing="rgba(15,26,27,.6)" debug={debugCaptions} />
    <Audio src={staticFile('mix.wav')} />
  </Finish>
);
