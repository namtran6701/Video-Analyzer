import { Composition, Still } from 'remotion';
import { Thumbnail } from './shots';
import { Film } from './Film';
import { FPS, HEIGHT, TOTAL, WIDTH } from './tokens';

export const RemotionRoot = () => (
  <>
  <Composition id="StoreWalkClaude" component={Film} durationInFrames={TOTAL} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ debugCaptions: false }} />
  <Still id="Thumbnail" component={Thumbnail} width={WIDTH} height={HEIGHT} />
  </>
);
