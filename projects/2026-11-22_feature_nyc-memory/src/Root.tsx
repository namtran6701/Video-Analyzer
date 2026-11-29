import { Composition } from 'remotion';
import { Film } from './Film';
import { DURATION, FPS } from './timeline';

export const RemotionRoot = () => (
  <Composition id="Film" component={Film} durationInFrames={DURATION} fps={FPS} width={1080} height={1920} />
);
