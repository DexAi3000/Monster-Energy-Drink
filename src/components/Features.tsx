import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import SplitType from 'split-type';
import { Zap, Activity, Flame, Target } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'High Voltage Energy',
    description: 'Custom energy blend designed to push you past your limits. 160mg of pure caffeine power.',
  },
  {
    icon: Activity,
    title: 'Enhanced Focus',
    description: 'Taurine and L-Carnitine infused for razor-sharp mental clarity during crunch time.',
  },
  {
    icon: Flame,
    title: 'Zero Sugar Crash',
    description: 'All the power, none of the sugar. Clean energy that keeps you going without the crash.',
  },
  {
    icon: Target,
    title: 'B-Vitamin Complex',
    description: 'Fortified with B2, B3, B6, and B12 to support your natural energy metabolism.',
  }
];

export function Features() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    if (!titleRef.current || !textRef.current) return;

    const splitTitle = new SplitType(titleRef.current, { types: 'lines,words' });
    
    gsap.set(splitTitle.words, { y: 50, opacity: 0 });
    gsap.set(textRef.current, { opacity: 0, x: 20 });
    gsap.set(cardsRef.current, { y: 50, opacity: 0, scale: 0.95 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 60%",
      }
    });

    tl.to(splitTitle.words, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.05,
      ease: "power4.out"
    })
    .to(textRef.current, {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.6")
    .to(cardsRef.current, {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: "back.out(1.2)"
    }, "-=0.4");

    return () => {
      splitTitle.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen w-full flex items-center z-10 py-24" id="features">
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 flex flex-col items-center">
        {/* Center content */}
        <div className="flex flex-col items-center w-full max-w-4xl text-center">
          <div className="mb-16">
            <h2 
              ref={titleRef}
              className="font-display font-bold text-5xl md:text-7xl uppercase tracking-tighter mb-6 text-white leading-[0.9]"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}
            >
              Engineered for <br/> <span className="text-monster-green">Performance</span>
            </h2>
            <p ref={textRef} className="font-sans text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
              We tore into a can of the meanest energy supplement on the planet. Then we made it better.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full text-left">
            {features.map((feature, idx) => (
              <div
                key={idx}
                ref={(el) => {
                  if (el) cardsRef.current[idx] = el;
                }}
                className="group p-8 bg-black/60 border border-white/5 backdrop-blur-md hover:border-monster-green/30 transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-monster-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-monster-green to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-x-full group-hover:translate-x-0" />
                
                <feature.icon className="w-10 h-10 text-monster-green mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500" />
                <h3 className="font-display font-bold text-xl uppercase tracking-wider mb-3 text-white group-hover:text-monster-green transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="font-sans text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
