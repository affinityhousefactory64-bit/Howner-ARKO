"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  ContactShadows,
  Center,
} from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import { ArkoModel } from "./ArkoModel";

/* Canvas de l'éclaté — l'explode est piloté par une MotionValue (scroll).
   ArkoModel.useFrame lit explode.get() à chaque frame. Caméra : léger dolly
   au fur et à mesure de l'explosion. frameloop="always" tant que visible
   (géré par le parent qui ne monte le canvas qu'à l'approche). */
export default function EclateCanvas({
  explode,
  active,
}: {
  explode: MotionValue<number>;
  active: boolean;
}) {
  return (
    <Canvas
      shadows
      frameloop={active ? "always" : "never"}
      dpr={[1, 2]}
      camera={{ position: [-11, 5.5, 12], fov: 32 }}
      gl={{ alpha: true, antialias: true, toneMappingExposure: 1.12 }}
      style={{ width: "100%", height: "100%", touchAction: "pan-y" }}
    >
      <hemisphereLight intensity={0.5} groundColor="#cfcabd" />
      <directionalLight
        position={[7, 13, 6]}
        intensity={2.1}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0002}
      />

      <Center disableY>
        <ArkoModel cladding="anthracite" explode={explode} showInterior />
      </Center>

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.4}
        scale={30}
        blur={2.6}
        far={9}
        resolution={1024}
        color="#3a382f"
      />
      <Environment resolution={256}>
        <Lightformer intensity={2.4} position={[0, 6, -6]} scale={[16, 6, 1]} />
        <Lightformer intensity={1.4} position={[-6, 4, 4]} scale={[8, 8, 1]} />
        <Lightformer intensity={1.2} position={[6, 3, 4]} scale={[8, 8, 1]} />
        <Lightformer
          intensity={1.6}
          position={[0, 8, 2]}
          scale={[12, 4, 1]}
          color="#fff7ec"
        />
      </Environment>

      <CameraRig explode={explode} />
    </Canvas>
  );
}

/* Dolly lent + légère orbite, indexés sur le facteur d'explosion. */
function CameraRig({ explode }: { explode: MotionValue<number> }) {
  const { camera } = useThree();
  const base = useRef(new THREE.Vector3(-11, 5.5, 12));
  useFrame((_, dt) => {
    const e = explode.get();
    // recul + montée douce quand ça s'éclate
    const target = new THREE.Vector3(
      base.current.x - e * 1.6,
      base.current.y + e * 1.4,
      base.current.z + e * 2.2,
    );
    camera.position.lerp(target, Math.min(1, dt * 2.2));
    camera.lookAt(0, 1.3, 0);
  });
  return null;
}
