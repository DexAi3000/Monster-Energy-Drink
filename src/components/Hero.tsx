import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import SplitType from 'split-type';
import { useStore } from '../lib/store';

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { isLoading } = useStore();

  useGSAP(() => {
    if (isLoading || !titleRef.current || !subtitleRef.current) return;

    // Split text
    const splitTitle = new SplitType(titleRef.current, { types: 'words,chars' });
    const splitSubtitle = new SplitType(subtitleRef.current, { types: 'words,chars' });

    // Ensure hidden initially to avoid flash
    gsap.set(splitTitle.chars, { yPercent: 100, opacity: 0 });
    gsap.set(splitSubtitle.chars, { opacity: 0, filter: 'blur(10px)' });
    gsap.set(buttonRef.current, { scale: 0.8, opacity: 0 });
    gsap.set(scrollRef.current, { opacity: 0, y: 20 });

    const tl = gsap.timeline({ delay: 0.2 });

    tl.to(splitTitle.chars, {
      yPercent: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.02,
      ease: 'power4.out',
    })
    .to(splitSubtitle.chars, {
      opacity: 1,
      filter: 'blur(0px)',
      duration: 0.8,
      stagger: 0.01,
      ease: 'power3.out',
    }, "-=0.5")
    .to(buttonRef.current, {
      scale: 1,
      opacity: 1,
      duration: 0.8,
      ease: 'back.out(1.5)',
    }, "-=0.5")
    .to(scrollRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out',
    }, "-=0.2");

    return () => {
      splitTitle.revert();
      splitSubtitle.revert();
    };
  }, [isLoading]);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center z-10 px-4">
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center text-center">
        <div className="overflow-hidden mb-4 pointer-events-none">
          <h1 
            ref={titleRef}
            className="font-display font-bold text-7xl md:text-[10rem] leading-[0.8] tracking-tighter uppercase text-white"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}
          >
            Unleash<br/>The <span className="text-monster-green filter drop-shadow-[0_0_15px_rgba(85,255,0,0.4)] inline-block">Beast</span>
          </h1>
        </div>
        
        <p
          ref={subtitleRef}
          className="font-sans text-lg md:text-xl text-gray-400 max-w-2xl mx-auto uppercase tracking-[0.3em]"
        >
          Zero Sugar. 100% Pure Adrenaline.
        </p>

        <div ref={buttonRef} className="mt-16">
          <button 
            data-hoverable
            className="group relative px-10 py-5 bg-transparent overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full border border-monster-green opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-0 w-full h-full bg-monster-green/5 -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-monster-green scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left" />
            
            <span className="relative font-display font-bold text-white uppercase tracking-[0.2em] text-sm group-hover:text-monster-green transition-colors duration-500">
              Explore The Edge
            </span>
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-gray-500 mb-4 font-sans">Scroll to power up</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-monster-green to-transparent animate-[pulse_2s_ease-in-out_infinite]" />
      </div>
    </section>
  );
}
