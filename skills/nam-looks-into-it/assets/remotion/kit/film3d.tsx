// Hero object in real 3D (React Three Fiber, no Blender): a thin slab with the episode's face image on its front,
// lit like a product shot over the studio void, turning slowly. Optional `dive` flies the camera into a point on the
// face for a push-through (pair with <PushThrough zoom={1}>). Build the face as a 2D still first:
//   npx remotion still Face public/hero/face.png   (a composition the size of `face` px, drawn with the kit)
import { RoundedBox } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useEffect, useState } from "react";
import { continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SRGBColorSpace, TextureLoader, type Texture } from "three";
import { spring } from "../lib/motion";

const useFaceTexture = (src: string) => {
  const [tex, setTex] = useState<Texture | null>(null);
  const [handle] = useState(() => delayRender(`hero face ${src}`));
  const advance = useThree((s) => s.advance);
  useEffect(() => {
    new TextureLoader().load(staticFile(src), (t) => {
      t.colorSpace = SRGBColorSpace;
      t.anisotropy = 8;
      setTex(t);
    });
  }, [src]);
  // ThreeCanvas only draws on frame changes while rendering, so draw once the textured mesh is committed, then release.
  useEffect(() => {
    if (!tex) return;
    advance(performance.now());
    continueRender(handle);
  }, [tex, handle, advance]);
  return tex;
};

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

type Dive = { at: number; dur: number; uv: [number, number] }; // uv: point on the face, 0..1 from top-left

const Scene = ({ face, aspect, at, turn, span, dive, center, size }: { face: string; aspect: number; at: number; turn: [number, number]; span: [number, number]; dive?: Dive; center: [number, number]; size: number }) => {
  const frame = useCurrentFrame();
  const { fps, width: vw, height: vh } = useVideoConfig();
  const camera = useThree((s) => s.camera);
  const visH = 2 * 10 * Math.tan((15 * Math.PI) / 180); // fov 30 at z 10
  const visW = visH * (vw / vh);
  const pos = [(center[0] - 0.5) * visW, (0.5 - center[1]) * visH];
  const w = size * visW;
  const tex = useFaceTexture(face);
  const h = w * aspect;
  const enter = frame < at ? 0 : Math.min(1, spring((frame - at) / fps, "heavy"));
  const t = ease((frame - span[0]) / (span[1] - span[0]));
  const d = dive ? ease((frame - dive.at) / dive.dur) : 0;
  const dz = d * d; // accelerate into the face
  // Rotation flattens to face-on during the dive so the camera lands square on the detail.
  const ry = ((turn[0] + (turn[1] - turn[0]) * t) * Math.PI / 180) * (1 - d);
  const rx = (-8 * Math.PI / 180) * (1 - d);
  const target = dive ? [pos[0] + (dive.uv[0] - 0.5) * w, pos[1] + (0.5 - dive.uv[1]) * h] : [0, 0];
  camera.position.set(target[0] * dz, target[1] * dz, 10 - 8.5 * dz);
  camera.lookAt(target[0] * dz, target[1] * dz, 0);
  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[-1, 7, 3]} intensity={1.6} castShadow shadow-mapSize={[2048, 2048]} shadow-radius={12} />
      <directionalLight position={[4, 1, 3]} intensity={0.6} />
      <group position={[pos[0], pos[1] + (1 - enter) * -0.5, 0]} rotation={[rx, ry, 0]} scale={0.96 + 0.04 * enter}>
        <RoundedBox args={[w, h, w * 0.02]} radius={w * 0.016} smoothness={4} castShadow>
          <meshPhysicalMaterial color="#ffffff" roughness={0.55} clearcoat={0.15} />
        </RoundedBox>
        {tex && (
          <mesh position={[0, 0, w * 0.0101]}>
            <planeGeometry args={[w - 0.02, h - 0.02]} />
            <meshStandardMaterial map={tex} roughness={0.7} />
          </mesh>
        )}
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, pos[1] - h / 2 - 0.35, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <shadowMaterial opacity={0.16 * enter * (1 - d)} />
      </mesh>
    </>
  );
};

// Full-frame canvas over <Studio> (transparent background), so the object and its shadow never clip. `center` is where
// the object's middle sits as a fraction of the frame; keep it above the caption band. `aspect` is face height / width,
// `size` its width as a fraction of the frame width, `turn` the slow yaw in degrees across `span` (the shot's [first, last] frame).
export const HeroObject3D = ({ face, aspect, at, turn = [-18, -8], span, dive, center = [0.5, 0.45], size = 0.55 }: {
  face: string; aspect: number; at: number; turn?: [number, number]; span: [number, number]; dive?: Dive; center?: [number, number]; size?: number;
}) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas width={width} height={height} shadows flat camera={{ fov: 30, position: [0, 0, 10] }} style={{ position: "absolute", inset: 0, background: "transparent" }}>
      <Scene face={face} aspect={aspect} at={at} turn={turn} span={span} dive={dive} center={center} size={size} />
    </ThreeCanvas>
  );
};
