import { Composition } from "remotion";
import { Cover, Film } from "./Film";
import { FPS, HEIGHT, TOTAL, WIDTH } from "./tokens";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Film" component={Film} durationInFrames={TOTAL} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Cover" component={Cover} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} />
  </>
);
