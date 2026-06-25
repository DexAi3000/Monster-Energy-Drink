import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '../lib/store';
import { useTexture } from '@react-three/drei';
import textureImg from '../assets/images/monster_label_texture_1782407988318.jpg';

gsap.registerPlugin(ScrollTrigger);

export function EnergyCan() {
  const canGroupRef = useRef<THREE.Group>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const { isLoading } = useStore();
  const texture = useTexture(textureImg);
  
  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }, [texture]);

  useEffect(() => {
    if (isLoading || !canGroupRef.current) return;

    // We will use scroll triggers to map scroll progress to the can's rotation/position
    // Since R3F doesn't have direct DOM access for triggers without custom setups, 
    // we map to total scroll height.
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1, // Smooth scrubbing
      }
    });

    // Animate the Y position, X and Y rotation across the scroll length
    tl.to(canGroupRef.current.position, {
      y: -10,
      ease: "none"
    }, 0)
    .to(canGroupRef.current.rotation, {
      x: Math.PI * 2,
      y: Math.PI * 4,
      z: Math.PI / 4,
      ease: "none"
    }, 0);

    return () => {
      tl.kill();
    };
  }, [isLoading]);

  useFrame((state, delta) => {
    if (!canGroupRef.current) return;
    
    // Add subtle idle floating/rotation
    canGroupRef.current.rotation.y += delta * 0.2;
    canGroupRef.current.position.y += Math.sin(state.clock.elapsedTime * 2) * 0.005;
  });

  return (
    <group ref={canGroupRef} dispose={null}>
      {/* Main Body */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1, 1, 4.2, 64]} />
        <meshPhysicalMaterial
          color="#0a0a0a"
          metalness={0.9}
          roughness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={2}
        />
      </mesh>

      {/* Top Bevel */}
      <mesh position={[0, 2.1, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.9, 1, 0.2, 64]} />
        <meshPhysicalMaterial color="#222" metalness={1} roughness={0.3} clearcoat={0.5} />
      </mesh>

      {/* Top Rim */}
      <mesh position={[0, 2.25, 0]} castShadow receiveShadow>
        <torusGeometry args={[0.85, 0.05, 16, 64]} />
        <meshPhysicalMaterial color="#silver" metalness={1} roughness={0.2} />
      </mesh>

      {/* Top Inner Lid */}
      <mesh position={[0, 2.2, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.85, 0.85, 0.05, 64]} />
        <meshPhysicalMaterial color="#333" metalness={0.8} roughness={0.4} />
      </mesh>

      {/* Bottom Bevel */}
      <mesh position={[0, -2.1, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.8, 1, 0.2, 64]} />
        <meshPhysicalMaterial color="#222" metalness={1} roughness={0.3} clearcoat={0.5} />
      </mesh>
      
      {/* Bottom Rim */}
      <mesh position={[0, -2.2, 0]} castShadow receiveShadow>
        <torusGeometry args={[0.75, 0.05, 16, 64]} />
        <meshPhysicalMaterial color="#silver" metalness={1} roughness={0.2} />
      </mesh>

      {/* Texture Label */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.01, 1.01, 4.1, 64]} />
        <meshPhysicalMaterial
          map={texture}
          metalness={0.6}
          roughness={0.2}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
        />
      </mesh>
    </group>
  );
}
