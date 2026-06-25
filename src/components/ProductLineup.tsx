import { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { cn } from '../lib/utils';
import SplitType from 'split-type';
import imgGreen from '../assets/images/monster_original_green_1782408326141.jpg';
import imgWhite from '../assets/images/monster_ultra_white_1782408343892.jpg';
import imgPink from '../assets/images/monster_pipeline_punch_1782408359663.jpg';
import imgBlue from '../assets/images/monster_mango_loco_1782408375897.jpg';

const products = [
  { id: 1, name: 'Original Green', color: '#55FF00', desc: 'The beast that started it all.', image: imgGreen },
  { id: 2, name: 'Ultra White', color: '#FFFFFF', desc: 'Zero sugar. Lighter tasting.', image: imgWhite },
  { id: 3, name: 'Pipeline Punch', color: '#FF69B4', desc: 'The perfect blend of Hawaii.', image: imgPink },
  { id: 4, name: 'Mango Loco', color: '#FFA500', desc: 'Crazy good taste with juice.', image: imgBlue },
];

export function ProductLineup() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  // Scroll reveal
  useGSAP(() => {
    if (!titleRef.current) return;
    
    const splitTitle = new SplitType(titleRef.current, { types: 'words' });
    
    gsap.set(splitTitle.words, { y: 50, opacity: 0 });
    
    gsap.to(splitTitle.words, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 70%",
      },
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out"
    });

    return () => {
      splitTitle.revert();
    };
  }, []);

  // Use simple CSS transitions for carousel state to keep it smooth and simple
  // GSAP could be used, but React state mapping to CSS transforms is very efficient here.

  return (
    <section ref={containerRef} className="relative min-h-screen w-full flex items-center z-10 py-24 bg-gradient-to-b from-transparent to-[#050505]">
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8">
        <div className="text-center mb-20">
          <h2 
            ref={titleRef}
            className="font-display font-bold text-4xl md:text-6xl uppercase tracking-tighter text-white"
          >
            Choose Your <span className="text-transparent bg-clip-text transition-colors duration-1000" style={{ backgroundImage: `linear-gradient(to right, ${products[activeIdx].color}, #fff)` }}>Weapon</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Visual Area for Carousel */}
          <div className="relative h-[60vh] flex items-center justify-center perspective-[1000px]">
             {products.map((p, i) => {
               const isActive = i === activeIdx;
               const offset = i - activeIdx;
               
               return (
                 <div
                    key={p.id}
                    className={cn(
                      "absolute w-64 h-96 border-2 backdrop-blur-md rounded-xl flex items-center justify-center overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isActive ? "z-20" : "z-10"
                    )}
                    style={{ 
                      borderColor: `${p.color}40`, 
                      backgroundColor: `${p.color}10`,
                      transform: `translateX(${offset * 80}%) translateZ(${isActive ? 0 : -200}px) rotateY(${offset * 35}deg) scale(${isActive ? 1 : 0.8})`,
                      opacity: isActive ? 1 : 0.3
                    }}
                    onClick={() => setActiveIdx(i)}
                 >
                    {/* Realistic Can Image */}
                    <div className="w-full h-full p-4 relative group">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 rounded-xl pointer-events-none" />
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        className={cn(
                          "w-full h-full object-cover rounded-lg shadow-2xl transition-transform duration-700",
                          isActive ? "scale-100" : "scale-110"
                        )}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 rounded-xl transition-shadow duration-500 z-20 pointer-events-none" style={{ boxShadow: isActive ? `inset 0 0 40px ${p.color}40` : `inset 0 0 0px transparent` }} />
                    </div>
                 </div>
               );
             })}
          </div>

          {/* Details Area */}
          <div className="flex flex-col justify-center relative h-64">
            {products.map((p, i) => (
              <div
                key={p.id}
                className={cn(
                  "absolute top-0 left-0 w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  i === activeIdx ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-8 pointer-events-none"
                )}
              >
                <h3 className="font-display font-bold text-4xl uppercase tracking-wider mb-4 transition-all duration-700" style={{ color: p.color, textShadow: i === activeIdx ? `0 0 30px ${p.color}40` : 'none' }}>
                  {p.name}
                </h3>
                <p className="font-sans text-gray-400 text-lg mb-8">
                  {p.desc}
                </p>
                <button 
                  data-hoverable
                  className="px-8 py-3 font-display font-bold uppercase tracking-widest text-sm transition-all duration-300 hover:scale-105"
                  style={{ backgroundColor: p.color, color: '#000', boxShadow: `0 0 20px ${p.color}40` }}
                >
                  Fuel Up
                </button>
              </div>
            ))}
            
            {/* Controls */}
            <div className="absolute bottom-0 left-0 flex gap-4 mt-8">
              {products.map((_, i) => (
                <button
                  key={i}
                  data-hoverable
                  onClick={() => setActiveIdx(i)}
                  className={cn(
                    "w-3 h-3 rounded-full transition-all duration-500 ease-out",
                    i === activeIdx ? "w-12 bg-white" : "bg-white/20 hover:bg-white/50"
                  )}
                  style={i === activeIdx ? { backgroundColor: products[i].color } : {}}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
