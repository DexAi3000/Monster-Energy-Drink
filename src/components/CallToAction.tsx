import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import SplitType from 'split-type';

export function CallToAction() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!titleRef.current || !textRef.current || !buttonRef.current || !glowRef.current) return;

    const splitTitle = new SplitType(titleRef.current, { types: 'chars' });

    gsap.set(splitTitle.chars, { opacity: 0, scale: 0, rotationX: 90 });
    gsap.set(textRef.current, { opacity: 0, y: 30 });
    gsap.set(buttonRef.current, { opacity: 0, scale: 0.8, y: 30 });
    gsap.set(glowRef.current, { scale: 0.5, opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 60%",
      }
    });

    tl.to(glowRef.current, {
      scale: 1,
      opacity: 0.1,
      duration: 2,
      ease: "power2.out"
    })
    .to(splitTitle.chars, {
      opacity: 1,
      scale: 1,
      rotationX: 0,
      duration: 0.8,
      stagger: 0.05,
      ease: "back.out(1.5)"
    }, "-=1.5")
    .to(textRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.5")
    .to(buttonRef.current, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.8,
      ease: "back.out(1.5)"
    }, "-=0.5");

    return () => {
      splitTitle.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[80vh] w-full flex items-center justify-center z-10 overflow-hidden bg-[#050505]">
      {/* Background glow */}
      <div ref={glowRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-monster-green rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 text-center px-4">
        <div>
          <h2 
            ref={titleRef}
            className="font-display font-bold text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter text-white mb-6 leading-[0.85] perspective-[1000px]"
          >
            Unleash <br />
            <span className="text-monster-green filter drop-shadow-[0_0_20px_rgba(85,255,0,0.5)] inline-block">The Beast</span>
          </h2>
          
          <p ref={textRef} className="font-sans text-gray-400 text-lg md:text-xl uppercase tracking-[0.3em] mb-12">
            Join the revolution today.
          </p>

          <button 
            ref={buttonRef}
            data-hoverable
            className="group relative inline-flex items-center justify-center px-12 py-6 overflow-hidden bg-monster-green text-black font-display font-bold uppercase tracking-widest text-xl"
          >
            <span className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
            <span className="absolute bottom-0 left-0 w-full h-[3px] bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left" />
            <span className="relative flex items-center gap-4">
              Get Yours Now
              <svg className="w-6 h-6 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {/* Grid background overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20 pointer-events-none" style={{ maskImage: 'linear-gradient(to top, rgba(0,0,0,1), rgba(0,0,0,0))' }} />
    </section>
  );
}
