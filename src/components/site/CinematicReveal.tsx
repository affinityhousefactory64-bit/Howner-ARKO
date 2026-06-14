"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { useFrame } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  ContactShadows,
  Center,
} from "@react-three/drei";
import * as THREE from "three";
import { ArkoModel } from "@/components/arko3d/ArkoModel";
import { useVisible } from "@/components/arko3d/useVisible";

/* ============================================================
   « La maison qui se révèle » — voyage caméra scrubbé au scroll :
   approche → vue éclatée → entrée. Un seul geste continu.
   ============================================================ */

type Key = { p: number; pos: [number, number, number]; look: [number, number, number] };
const KEYS: Key[] = [
  { p: 0.0, pos: [-15, 6.5, 17], look: [0, 1.2, 0] },
  { p: 0.2, pos: [-10.5, 4.5, 12], look: [0, 1.4, 0] },
  { p: 0.42, pos: [0.2, 13, 10.5], look: [0, 0.3, 0] },
  { p: 0.62, pos: [-3, 3.2, 12.5], look: [0, 1.3, 0] },
  { p: 0.82, pos: [1.2, 1.95, 7], look: [1.6, 1.4, -1.6] },
  { p: 1.0, pos: [1.9, 1.65, 3.6], look: [2.4, 1.4, -2.4] },
];

const smooth = (t: number) => t * t * (3 - 2 * t);

function sample(p: number) {
  const c = Math.max(0, Math.min(1, p));
  let i = 0;
  while (i < KEYS.length - 2 && c > KEYS[i + 1].p) i++;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const t = smooth((c - a.p) / (b.p - a.p));
  const lerp = (x: number, y: number) => x + (y - x) * t;
  return {
    pos: [lerp(a.pos[0], b.pos[0]), lerp(a.pos[1], b.pos[1]), lerp(a.pos[2], b.pos[2])] as const,
    look: [lerp(a.look[0], b.look[0]), lerp(a.look[1], b.look[1]), lerp(a.look[2], b.look[2])] as const,
  };
}

function Rig({
  progress,
  explode,
}: {
  progress: MotionValue<number>;
  explode: MotionValue<number>;
}) {
  const target = useRef(new THREE.Vector3(0, 1.2, 0));
  useFrame((state) => {
    const { pos, look } = sample(progress.get());
    state.camera.position.set(pos[0], pos[1], pos[2]);
    target.current.set(look[0], look[1], look[2]);
    state.camera.lookAt(target.current);
  });

  return (
    <>
      <hemisphereLight intensity={0.5} groundColor="#cfcabd" />
      <directionalLight
        position={[7, 13, 6]}
        intensity={2.1}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0002}
      />
      <Center disableY>
        <ArkoModel cladding="anthracite" explode={explode} />
      </Center>
      <ContactShadows position={[0, 0.01, 0]} opacity={0.4} scale={30} blur={2.8} far={9} resolution={1024} color="#3a382f" />
      <Environment resolution={256}>
        <Lightformer intensity={2.4} position={[0, 6, -6]} scale={[16, 6, 1]} />
        <Lightformer intensity={1.4} position={[-7, 4, 5]} scale={[8, 8, 1]} />
        <Lightformer intensity={1.2} position={[7, 3, 5]} scale={[8, 8, 1]} />
        <Lightformer intensity={1.6} position={[0, 9, 2]} scale={[12, 4, 1]} color="#fff7ec" />
      </Environment>
    </>
  );
}

const BEATS = [
  { t: "Elle apparaît.", at: [0.0, 0.06, 0.15, 0.2] },
  { t: "Elle s'ouvre.", at: [0.24, 0.3, 0.36, 0.42] },
  { t: "Tout est déjà là.", at: [0.46, 0.52, 0.58, 0.64] },
  { t: "Vous entrez.", at: [0.7, 0.78, 0.95, 1.0] },
] as const;

function Beat({
  text,
  at,
  progress,
}: {
  text: string;
  at: readonly number[];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, [...at], [0, 1, 1, 0]);
  const y = useTransform(progress, [at[0], at[1]], [24, 0]);
  return (
    <motion.h2
      style={{ opacity, y }}
      className="absolute bottom-[12vh] left-1/2 w-full -translate-x-1/2 px-6 text-center kinetic text-canvas [font-size:var(--text-h1)]"
    >
      {text}
    </motion.h2>
  );
}

export function CinematicReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const { ref: visRef, visible } = useVisible<HTMLDivElement>();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const explode = useTransform(scrollYProgress, [0.18, 0.4, 0.6], [0, 1, 0]);

  // Repli mouvement réduit : image fixe, pas de scrub.
  if (reduce) {
    return (
      <section className="bg-ink py-24 text-canvas">
        <div className="container-page">
          <p className="eyebrow text-canvas/60">La maison qui se révèle</p>
          <h2 className="mt-4 max-w-3xl kinetic text-canvas [font-size:var(--text-h1)]">
            Elle apparaît, s'ouvre, se révèle.
          </h2>
        </div>
        <div className="relative mt-10 h-[70vh] w-full">
          <Canvas shadows dpr={[1, 2]} camera={{ position: [-10.5, 4.5, 12], fov: 38 }} gl={{ alpha: true, toneMappingExposure: 1.12 }}>
            <Rig progress={scrollYProgress} explode={explode} />
          </Canvas>
        </div>
      </section>
    );
  }

  return (
    <section
      id="reveler"
      ref={ref}
      className="relative h-[420vh] bg-ink"
    >
      <div ref={visRef} className="sticky top-0 h-screen overflow-hidden">
        <Canvas
          shadows
          frameloop={visible ? "always" : "never"}
          dpr={[1, 2]}
          camera={{ position: [-15, 6.5, 17], fov: 38 }}
          gl={{ alpha: true, antialias: true, toneMappingExposure: 1.12 }}
        >
          <Rig progress={scrollYProgress} explode={explode} />
        </Canvas>

        {/* Beats de texte */}
        <div className="pointer-events-none absolute inset-0">
          <div className="container-page absolute left-1/2 top-[9vh] -translate-x-1/2 text-center">
            <p className="eyebrow text-canvas/55">La maison qui se révèle</p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-canvas/55">
              Structure, isolation, finitions — une vraie maison, à la bonne
              échelle.
            </p>
          </div>
          {BEATS.map((b) => (
            <Beat key={b.t} text={b.t} at={b.at} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
