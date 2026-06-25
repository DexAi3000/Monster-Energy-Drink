import { Canvas } from '@react-three/fiber';
import { Environment, Float, Sparkles, ContactShadows } from '@react-three/drei';
import { EnergyCan } from './EnergyCan';
import { Particles } from './Particles';
import { Suspense } from 'react';
import { EffectComposer, Bloom, DepthOfField, Noise, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import * as THREE from 'three';

export function Scene() {
  return (
    <div className="fixed top-0 left-0 w-full h-screen z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#050505']} />
        
        {/* Cinematic Lighting Setup */}
        <ambientLight intensity={0.5} />
        
        {/* Key Light */}
        <rectAreaLight 
          width={5} 
          height={10} 
          color="#ffffff" 
          intensity={5} 
          position={[-5, 5, 5]} 
          lookAt={[0, 0, 0] as any} 
        />
        
        {/* Fill Light (Green) */}
        <rectAreaLight 
          width={5} 
          height={10} 
          color="#55FF00" 
          intensity={10} 
          position={[5, -5, 5]} 
          lookAt={[0, 0, 0] as any} 
        />
        
        {/* Rim Light */}
        <spotLight 
          position={[0, 10, -10]} 
          angle={0.5} 
          penumbra={1} 
          intensity={10} 
          color="#55FF00" 
        />

        <Suspense fallback={null}>
            <Float
              speed={1.5}
              rotationIntensity={0.5}
              floatIntensity={1}
              floatingRange={[-0.2, 0.2]}
            >
              <EnergyCan />
            </Float>
            <Particles count={300} />
            <Sparkles count={150} scale={15} size={3} speed={0.4} color="#55FF00" />
            
            <ContactShadows 
              position={[0, -4, 0]} 
              opacity={0.5} 
              scale={20} 
              blur={2} 
              far={10} 
              color="#000000"
            />

            <Environment preset="studio" environmentIntensity={0.5} />
        </Suspense>

        <EffectComposer multisampling={4}>
          <Bloom luminanceThreshold={0.5} mipmapBlur intensity={1.5} />
          <DepthOfField focusDistance={0} focalLength={0.02} bokehScale={3} height={480} />
          <ChromaticAberration 
            offset={new THREE.Vector2(0.002, 0.002)} 
          />
          <Noise opacity={0.03} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
