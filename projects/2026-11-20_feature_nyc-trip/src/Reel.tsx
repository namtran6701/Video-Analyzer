import { Audio } from '@remotion/media';
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Chapter, Film, Title } from './Film';
import { Finish } from './lib/finish';
import { Shots } from './Shots';
import { AUDIO, B, CHAPTERS, DURATION, f, FADE } from './timeline';

export const Reel = () => {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [DURATION - FADE, DURATION - 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Finish grain={0.045}>
      <Film>
        <Shots />
      </Film>
      <Title from={f(0.35)} to={f(B[5]) - 4} />
      {CHAPTERS.map(([t, text]) => (
        <Chapter key={text} at={f(t)} text={text} />
      ))}
      <AbsoluteFill style={{ background: '#000', opacity: out }} />
      <Audio src={staticFile(AUDIO)} />
    </Finish>
  );
};
