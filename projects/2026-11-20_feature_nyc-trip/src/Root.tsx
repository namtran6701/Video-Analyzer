import { Composition } from 'remotion';
import { Reel } from './Reel';
import { DURATION, FPS } from './timeline';

export const RemotionRoot = () => (
  <Composition id="Reel" component={Reel} durationInFrames={DURATION} fps={FPS} width={1080} height={1920} />
);
