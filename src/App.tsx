import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Cursor } from './components/Cursor';
import { Scene } from './components/Scene';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Stats } from './components/Stats';
import { ProductLineup } from './components/ProductLineup';
import { CallToAction } from './components/CallToAction';
import { Preloader } from './components/Preloader';
import { useStore } from './lib/store';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const { isLoading, setScrollProgress } = useStore();
  
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);
    
    lenis.on('scroll', (e: any) => {
      setScrollProgress(e.progress);
    });

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
    };
  }, [setScrollProgress]);

  return (
    <main className="relative bg-monster-dark min-h-screen overflow-x-hidden selection:bg-monster-green selection:text-black">
      <Preloader />
      
      {!isLoading && <Cursor />}
      
      <div className={`transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Scene />
        
        <div className="relative z-10 pointer-events-none">
          <div className="pointer-events-auto">
            <Hero />
            <Features />
            <Stats />
            <ProductLineup />
            <CallToAction />
          </div>
        </div>
      </div>
      
      {/* Abstract Grid Overlay for consistent texture */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSg4NSwgMjU1LCAwLCAwLjIpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')]" />
    </main>
  );
}
