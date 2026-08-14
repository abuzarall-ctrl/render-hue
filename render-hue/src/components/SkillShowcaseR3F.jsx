import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture, OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

import image1 from '../assets/ChatGPT_Image_Aug_14__2026__11_52_25_AM-removebg-preview.png';
import image2 from '../assets/ChatGPT_Image_Aug_14__2026__11_52_32_AM-removebg-preview.png';
import image3 from '../assets/ChatGPT_Image_Aug_14__2026__11_52_39_AM-removebg-preview.png';
import image4 from '../assets/ChatGPT_Image_Aug_14__2026__11_57_26_AM-removebg-preview.png';

import './SkillShowcaseR3F.css';

const IMAGES = [
  { src: image1, alt: 'Showcase image 1' },
  { src: image2, alt: 'Showcase image 2' },
  { src: image3, alt: 'Showcase image 3' },
  { src: image4, alt: 'Showcase image 4' },
];

function Planes({ textures, indexRef, transitionRef }) {
  const meshes = useRef([]);
  useEffect(() => {
    // ensure first image visible immediately
    const first = meshes.current[0];
    if (first && first.material) {
      first.material.opacity = 1;
      first.scale.set(1, 1, 1);
      first.position.y = 0;
    }
  }, []);

  useFrame((_, delta) => {
    // update transition progress
    if (transitionRef.current.active) {
      transitionRef.current.progress = Math.min(1, transitionRef.current.progress + delta / transitionRef.current.fade);
    }

    meshes.current.forEach((m, i) => {
      if (!m) return;
      const currentIndex = indexRef && indexRef.current && indexRef.current.currentState
        ? indexRef.current.currentState.currentIndex
        : 0;
      const t = transitionRef.current;

      // determine target opacity
      let target = 0;
      if (!t.active) {
        target = i === currentIndex ? 1 : 0;
      } else {
        if (i === t.from) target = 1 - t.progress;
        else if (i === t.to) target = t.progress;
        else target = 0;
      }

      // lerp for smoothness
      m.material.opacity += (target - m.material.opacity) * Math.min(1, delta * 8);

      // subtle scale and position for active image
      const activeFactor = m.material.opacity;
      const scale = 0.97 + 0.03 * activeFactor;
      const y = -0.08 + 0.08 * activeFactor; // slight upward move
      m.scale.lerp({ x: scale, y: scale, z: 1 }, Math.min(1, delta * 6));
      m.position.y += (y - m.position.y) * Math.min(1, delta * 6);
      // emissive-like glow via material.color/intensity (using basic approach)
    });
  });

  return (
    <group>
      {textures.map((tex, i) => (
        <group key={i}>
          {/* dark backing plane to hide checkerboard and blend into background */}
          <mesh position={[0, -0.02 + i * 0.001, -i * 0.011]} rotation={[ -0.06 + i * 0.01, 0.12 - i * 0.02, 0 ]}>
            <planeGeometry args={[1.28, 0.78]} />
            <meshStandardMaterial color={'#071116'} transparent opacity={0.72} roughness={0.6} metalness={0.1} />
          </mesh>

          <mesh
            ref={(el) => (meshes.current[i] = el)}
            position={[0, -0.02 + i * 0.001, -i * 0.01]}
            rotation={[ -0.06 + i * 0.01, 0.12 - i * 0.02, 0 ]}
          >
            <planeGeometry args={[1.2, 0.72]} />
            <meshStandardMaterial map={tex} transparent opacity={0} depthTest={true} toneMapped={true} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Scene({ images }) {
  const textures = useTexture(images.map((i) => i.src));
  const indexRef = useRef({ currentState: { currentIndex: 0 } });
  const transitionRef = useRef({ active: false, from: 0, to: 1, progress: 0, fade: 1 });

  // cycling logic
  useEffect(() => {
    let mounted = true;
    const visible = 3.5;
    const fade = 1.0;

    transitionRef.current.fade = fade;

    let timeoutId = null;

    const scheduleNext = (delay) => {
      timeoutId = setTimeout(() => {
        if (!mounted) return;
        // start transition
        const from = indexRef.current.currentState.currentIndex;
        const to = (from + 1) % images.length;
        transitionRef.current.active = true;
        transitionRef.current.from = from;
        transitionRef.current.to = to;
        transitionRef.current.progress = 0;

        // after fade, commit
        timeoutId = setTimeout(() => {
          if (!mounted) return;
          indexRef.current.currentState.currentIndex = to;
          transitionRef.current.active = false;
          transitionRef.current.progress = 0;
          scheduleNext(visible * 1000);
        }, fade * 1000);
      }, delay);
    };

    // initial wait then start
    scheduleNext(visible * 1000);

    return () => {
      mounted = false;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [images.length]);

  // lights
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight intensity={0.6} position={[2, 2, 2]} />
      <Suspense fallback={null}>
        <Planes textures={textures} indexRef={indexRef} transitionRef={transitionRef} />
      </Suspense>
      <EffectComposer disableNormalPass>
        <Bloom luminanceThreshold={0.15} luminanceSmoothing={0.9} intensity={0.6} kernelSize={3} />
      </EffectComposer>
    </>
  );
}

export default function SkillShowcaseR3F() {
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className="skill-r3f-wrapper" aria-hidden={false}>
      <Canvas camera={{ position: [0, 0, 2.2], fov: 40 }} dpr={Math.min(2, window.devicePixelRatio || 1)}>
        <Scene images={IMAGES} />
      </Canvas>
      <noscript className="skill-fallback">{/* fallback could show first image */}</noscript>
    </div>
  );
}
