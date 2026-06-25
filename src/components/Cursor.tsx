import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { cn } from '../lib/utils';

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    
    // Only run on desktop
    mm.add("(min-width: 768px)", () => {
      // Set initial scale
      gsap.set([dotRef.current, ringRef.current], { xPercent: -50, yPercent: -50 });

      // Quick setters for performance
      const xToDot = gsap.quickTo(dotRef.current, "x", { duration: 0.15, ease: "power3" });
      const yToDot = gsap.quickTo(dotRef.current, "y", { duration: 0.15, ease: "power3" });
      
      const xToRing = gsap.quickTo(ringRef.current, "x", { duration: 0.4, ease: "power3" });
      const yToRing = gsap.quickTo(ringRef.current, "y", { duration: 0.4, ease: "power3" });

      const handleMouseMove = (e: MouseEvent) => {
        xToDot(e.clientX);
        yToDot(e.clientY);
        xToRing(e.clientX);
        yToRing(e.clientY);
      };

      const handleMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (
          target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button') ||
          target.closest('a') ||
          target.hasAttribute('data-hoverable')
        ) {
          setIsHovering(true);
        } else {
          setIsHovering(false);
        }
      };

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseover', handleMouseOver);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseover', handleMouseOver);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className={cn(
          "fixed top-0 left-0 w-3 h-3 bg-monster-green rounded-full pointer-events-none z-[100] mix-blend-screen transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hidden md:block",
          isHovering ? "scale-50" : "scale-100"
        )}
      />
      <div
        ref={ringRef}
        className={cn(
          "fixed top-0 left-0 w-12 h-12 border border-monster-green/50 rounded-full pointer-events-none z-[99] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hidden md:block",
          isHovering ? "scale-150 border-monster-green/80 bg-monster-green/10" : "scale-100"
        )}
      />
    </>
  );
}
