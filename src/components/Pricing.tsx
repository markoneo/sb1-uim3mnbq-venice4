import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import './MagicBento.css';
import BlurText from './BlurText';

interface PricingProps {
  onPlanSelect?: (planData: any) => void;
}

const DEFAULT_SPOTLIGHT_RADIUS = 300;

const calculateSpotlightValues = (radius: number) => ({
  proximity: radius * 0.5,
  fadeDistance: radius * 0.75
});

const updateCardGlowProperties = (card: HTMLElement, mouseX: number, mouseY: number, glow: number) => {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;

  card.style.setProperty('--glow-x', `${relativeX}%`);
  card.style.setProperty('--glow-y', `${relativeY}%`);
  card.style.setProperty('--glow-intensity', glow.toString());
};

const GlobalSpotlight: React.FC<{ gridRef: React.RefObject<HTMLDivElement> }> = ({ gridRef }) => {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!gridRef?.current) return;

    const spotlight = document.createElement('div');
    spotlight.className = 'global-spotlight';
    spotlight.style.cssText = `
      position: fixed;
      width: 800px;
      height: 800px;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle,
        rgba(255, 255, 255, 0.15) 0%,
        rgba(255, 255, 255, 0.08) 15%,
        rgba(255, 255, 255, 0.04) 25%,
        rgba(255, 255, 255, 0.02) 40%,
        rgba(255, 255, 255, 0.01) 65%,
        transparent 70%
      );
      z-index: 200;
      opacity: 0;
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    `;
    document.body.appendChild(spotlight);
    spotlightRef.current = spotlight;

    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current || !gridRef.current) return;

      const section = gridRef.current.closest('.bento-section');
      const rect = section?.getBoundingClientRect();
      const mouseInside =
        rect && e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;

      const cards = gridRef.current.querySelectorAll('.magic-bento-card');

      if (!mouseInside) {
        gsap.to(spotlightRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
        cards.forEach(card => {
          (card as HTMLElement).style.setProperty('--glow-intensity', '0');
        });
        return;
      }

      const { proximity, fadeDistance } = calculateSpotlightValues(DEFAULT_SPOTLIGHT_RADIUS);
      let minDistance = Infinity;

      cards.forEach(card => {
        const cardElement = card as HTMLElement;
        const cardRect = cardElement.getBoundingClientRect();
        const centerX = cardRect.left + cardRect.width / 2;
        const centerY = cardRect.top + cardRect.height / 2;
        const distance =
          Math.hypot(e.clientX - centerX, e.clientY - centerY) - Math.max(cardRect.width, cardRect.height) / 2;
        const effectiveDistance = Math.max(0, distance);

        minDistance = Math.min(minDistance, effectiveDistance);

        let glowIntensity = 0;
        if (effectiveDistance <= proximity) {
          glowIntensity = 1;
        } else if (effectiveDistance <= fadeDistance) {
          glowIntensity = (fadeDistance - effectiveDistance) / (fadeDistance - proximity);
        }

        updateCardGlowProperties(cardElement, e.clientX, e.clientY, glowIntensity);
      });

      gsap.to(spotlightRef.current, {
        left: e.clientX,
        top: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
      });

      const targetOpacity =
        minDistance <= proximity
          ? 0.8
          : minDistance <= fadeDistance
            ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.8
            : 0;

      gsap.to(spotlightRef.current, {
        opacity: targetOpacity,
        duration: targetOpacity > 0 ? 0.2 : 0.5,
        ease: 'power2.out'
      });
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      spotlightRef.current?.parentNode?.removeChild(spotlightRef.current);
    };
  }, [gridRef]);

  return null;
};

const PricingCard: React.FC<{
  children: React.ReactNode;
  color: string;
  glowColor: string;
}> = ({ children, color, glowColor }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      gsap.to(card, {
        rotateX,
        rotateY,
        duration: 0.3,
        ease: 'power2.out',
        transformPerspective: 1000
      });
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.3,
        ease: 'power2.out'
      });
    };

    const handleClick = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('div');
      ripple.style.cssText = `
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: inherit;
        background: radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.4) 0%, transparent 50%);
        pointer-events: none;
        z-index: 1000;
        top: 0;
        left: 0;
      `;

      card.appendChild(ripple);

      gsap.fromTo(
        ripple,
        { scale: 0, opacity: 1 },
        {
          scale: 2,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          onComplete: () => ripple.remove()
        }
      );
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);
    card.addEventListener('click', handleClick);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
      card.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`magic-bento-card magic-bento-card--border-glow bg-gradient-to-br ${color} rounded-2xl p-6 shadow-2xl text-white`}
      style={{
        '--glow-color': glowColor,
        transformStyle: 'preserve-3d'
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
};

const Pricing: React.FC<PricingProps> = ({ onPlanSelect }) => {
  const gridRef = useRef<HTMLDivElement>(null);

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <GlobalSpotlight gridRef={gridRef} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <BlurText
            text="Additional Services"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mb-4"
            delay={100}
            animateBy="words"
            direction="top"
          />
          <div className="w-16 h-1 bg-teal-500 mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Customize your Venice to Trieste transfer to suit your cruise ship schedule and luggage needs
          </p>
        </div>

        <div className="card-grid bento-section" ref={gridRef}>
          {/* Trieste Airport Service */}
          <PricingCard color="from-emerald-500 to-emerald-600" glowColor="16, 185, 129">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-10 rounded-full -mr-12 -mt-12"></div>
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-white opacity-5 rounded-full -ml-10 -mb-10"></div>

            <div className="relative z-10">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mr-3">
                  <span className="text-xl">✈️</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Trieste Airport Transfer</h3>
                  <p className="text-emerald-100 text-sm">Trieste Airport ↔ Trieste City</p>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-3xl font-bold mb-2">€125</div>
                <p className="text-emerald-100 mb-2">Car OR Van - same price!</p>
                <div className="text-sm space-y-1">
                  <p>✅ Up to 7 passengers</p>
                  <p>✅ 10 medium luggage</p>
                  <p>✅ Flight monitoring</p>
                  <p>✅ Special rate</p>
                </div>
              </div>

              <div className="bg-white bg-opacity-15 rounded-lg p-3 mb-4">
                <h4 className="font-semibold mb-2 text-sm">🎯 Perfect For:</h4>
                <div className="text-xs space-y-1">
                  <p>• Airport to cruise port</p>
                  <p>• Airport to city hotels</p>
                  <p>• Short Trieste transfers</p>
                </div>
              </div>

              <button
                onClick={() => {
                  const planData = {
                    from: 'trieste-airport',
                    to: 'trieste-port',
                    date: new Date().toISOString().split('T')[0],
                    passengers: '1',
                    vehicleType: 'Trieste Airport Transfer',
                    vehicleDescription: 'Audi A6 or Mercedes Vito',
                    basePrice: 125,
                    maxPassengers: 7
                  };
                  if (onPlanSelect) {
                    onPlanSelect(planData);
                  }
                }}
                className="w-full bg-white text-emerald-600 py-2 px-4 rounded-lg font-semibold hover:bg-emerald-50 transition-colors text-sm"
              >
                Select Trieste Airport Transfer
              </button>
            </div>
          </PricingCard>

          {/* Ravenna Port or Hotels Service */}
          <PricingCard color="from-amber-500 to-amber-600" glowColor="245, 158, 11">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-10 rounded-full -mr-12 -mt-12"></div>
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-white opacity-5 rounded-full -ml-10 -mb-10"></div>

            <div className="relative z-10">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mr-3">
                  <span className="text-xl">🚢</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Ravenna Port or Hotels</h3>
                  <p className="text-amber-100 text-sm">Venice ↔ Ravenna</p>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-3xl font-bold mb-2">from €380</div>
                <p className="text-amber-100 mb-2">Car, Van or Minibus available</p>
                <div className="text-sm space-y-1">
                  <p>✅ Up to 14 passengers</p>
                  <p>✅ Cruise port transfers</p>
                  <p>✅ Hotel pickups</p>
                  <p>✅ Professional driver</p>
                </div>
              </div>

              <div className="bg-white bg-opacity-15 rounded-lg p-3 mb-4">
                <h4 className="font-semibold mb-2 text-sm">🎯 Perfect For:</h4>
                <div className="text-xs space-y-1">
                  <p>• Cruise passengers to/from Ravenna</p>
                  <p>• Hotel transfers in Ravenna</p>
                  <p>• Groups of any size</p>
                </div>
              </div>

              <button
                onClick={() => {
                  const planData = {
                    from: 'venice-airport',
                    to: 'ravenna-port',
                    date: new Date().toISOString().split('T')[0],
                    passengers: '1',
                    vehicleType: 'Ravenna Transfer',
                    vehicleDescription: 'Audi A6 or Mercedes Vito',
                    basePrice: 380,
                    maxPassengers: 14
                  };
                  if (onPlanSelect) {
                    onPlanSelect(planData);
                  }
                }}
                className="w-full bg-white text-amber-600 py-2 px-4 rounded-lg font-semibold hover:bg-amber-50 transition-colors text-sm"
              >
                Select Ravenna Transfer
              </button>
            </div>
          </PricingCard>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
