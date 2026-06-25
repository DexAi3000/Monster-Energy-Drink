import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useStore } from '../lib/store';

export function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const { setIsLoading } = useStore();

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setIsLoading(false);
      }
    });

    const progressObj = { value: 0 };

    tl.to(progressObj, {
      value: 100,
      duration: 2.5,
      ease: "power3.inOut",
      onUpdate: () => {
        if (progressRef.current) {
          progressRef.current.innerText = `${Math.round(progressObj.value)}%`;
        }
      }
    })
    .to(textRef.current, {
      y: -50,
      opacity: 0,
      duration: 0.8,
      ease: "power4.in"
    }, "-=0.2")
    .to(containerRef.current, {
      yPercent: -100,
      duration: 1.2,
      ease: "expo.inOut"
    }, "-=0.4");

    return () => {
      tl.kill();
    };
  }, [setIsLoading]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-monster-dark text-monster-green overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(85,255,0,0.1)_0%,transparent_70%)]" />
      <div className="relative z-10 flex flex-col items-center" ref={textRef}>
        <div className="text-sm font-sans tracking-[0.5em] uppercase mb-4 text-white/50">Initializing System</div>
        <div 
          ref={progressRef}
          className="font-display text-7xl md:text-9xl font-bold tracking-tighter"
        >
          0%
        </div>
      </div>
    </div>
  );
}
