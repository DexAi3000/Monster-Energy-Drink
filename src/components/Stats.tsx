import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const stats = [
  { value: 160, suffix: 'mg', label: 'Caffeine' },
  { value: 0, suffix: 'g', label: 'Sugar' },
  { value: 10, suffix: 'cal', label: 'Calories' },
  { value: 100, suffix: '%', label: 'Intensity' },
];

function Counter({ value, suffix = "", delay = 0 }: { value: number; suffix?: string; delay?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!nodeRef.current) return;
    
    const obj = { val: 0 };
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: nodeRef.current,
        start: "top 80%",
      }
    });

    tl.to(obj, {
      val: value,
      duration: 2,
      delay,
      ease: "power3.out",
      onUpdate: () => {
        if (nodeRef.current) {
          nodeRef.current.innerText = Math.round(obj.val) + suffix;
        }
      }
    });

    return () => {
      tl.kill();
    };
  }, [value, suffix, delay]);

  return <span ref={nodeRef}>0{suffix}</span>;
}

export function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    gsap.set(itemsRef.current, { y: 50, opacity: 0, scale: 0.9 });

    gsap.to(itemsRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
      },
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1,
      stagger: 0.1,
      ease: "back.out(1.5)"
    });
  }, []);

  return (
    <section ref={containerRef} className="relative w-full py-32 z-10 bg-black/50 backdrop-blur-md border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              ref={el => { if (el) itemsRef.current[idx] = el; }}
              className="flex flex-col items-center justify-center p-8 relative group"
            >
              <div className="absolute inset-0 bg-monster-green opacity-0 group-hover:opacity-5 blur-xl transition-opacity duration-500 rounded-full" />
              <h4 className="font-display font-bold text-5xl md:text-7xl text-white mb-2 tracking-tighter drop-shadow-[0_0_15px_rgba(85,255,0,0.3)] group-hover:text-monster-green transition-colors">
                <Counter value={stat.value} suffix={stat.suffix} delay={idx * 0.1} />
              </h4>
              <p className="font-sans uppercase tracking-[0.2em] text-sm text-gray-500 font-semibold group-hover:text-white transition-colors">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
