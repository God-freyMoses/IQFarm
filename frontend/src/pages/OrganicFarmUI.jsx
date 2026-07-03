import React, { useState, useEffect } from 'react';

const OrganicFarmUI = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [statsCount, setStatsCount] = useState(0);
  const [activeFeature, setActiveFeature] = useState(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const interval = setInterval(() => {
      setStatsCount((prev) => {
        if (prev < 86700) return prev + 867;
        clearInterval(interval);
        return 86700;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const features = [
    'Field-ready alerts for irrigation and disease risk',
    'Weather-aware planning that saves time and input cost',
    'Actionable recommendations for every crop cycle',
  ];

  return (
    <div className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-b from-surface to-surface-container p-4 md:p-8">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-primary-container opacity-20 blur-3xl"></div>
        <div className="absolute -right-32 top-1/2 h-96 w-96 rounded-full bg-primary-container opacity-20 blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl p-4">
        <div className={`flex flex-col gap-8 transition-all duration-1000 md:flex-row ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="transition-all duration-700 delay-300 md:w-1/2" style={{ transform: isVisible ? 'translateX(0)' : 'translateX(-50px)', opacity: isVisible ? 1 : 0 }}>
            <div className="overflow-hidden rounded-xl border-outline-variant bg-white shadow-soft transition-all duration-500 hover:-translate-y-2" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
              <img src="farmer.webp" alt="Farmers in the field" className={`h-auto w-full transition-all duration-700 ${isHovering ? 'scale-110' : 'scale-100'}`} />
            </div>

            <div className="mt-4 flex max-w-xs items-center gap-3 rounded-xl border-outline-variant bg-primary p-4 text-on-primary shadow-soft" style={{ transform: isVisible ? 'translateY(0)' : 'translateY(30px)', opacity: isVisible ? 1 : 0, transitionDelay: '600ms', transitionProperty: 'all', transitionDuration: '700ms' }}>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-container text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <div>
                <div className="text-3xl font-bold">{statsCount.toLocaleString()}</div>
                <div className="text-sm text-on-primary/80">Daily decisions supported</div>
              </div>
            </div>
          </div>

          <div className="text-on-surface md:w-1/2" style={{ transform: isVisible ? 'translateX(0)' : 'translateX(50px)', opacity: isVisible ? 1 : 0, transitionDelay: '300ms', transitionProperty: 'all', transitionDuration: '700ms' }}>
            <p className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.28em] text-primary">Why IQFarm</p>
            <h2 className="mb-6 text-4xl font-black leading-tight text-primary md:text-5xl">Clarity for every field, every season.</h2>
            <p className="mb-8 text-base leading-relaxed text-on-surface-variant">IQFarm brings together disease detection, weather forecasting, and soil logic into one dependable workspace for modern growers.</p>

            <div className="mb-8 space-y-4">
              {features.map((feature, index) => (
                <div key={index} className={`flex items-start gap-3 rounded-lg border p-3 transition-all duration-300 ${activeFeature === index ? 'border-primary bg-surface-container shadow-soft' : 'border-outline-variant bg-white'}`} onMouseEnter={() => setActiveFeature(index)} onMouseLeave={() => setActiveFeature(null)} style={{ transform: isVisible ? 'translateX(0)' : 'translateX(30px)', opacity: isVisible ? 1 : 0, transitionDelay: `${1300 + index * 100}ms`, transitionProperty: 'all', transitionDuration: '700ms' }}>
                  <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-sm text-on-primary">
                    ✓
                  </div>
                  <div className="text-on-surface">{feature}</div>
                </div>
              ))}
            </div>

            <div className="mb-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border-outline-variant bg-white/80 p-3">
                <div className="text-2xl font-black text-primary">24/7</div>
                <div className="text-sm text-on-surface-variant">Continuous monitoring</div>
              </div>
              <div className="rounded-xl border-outline-variant bg-white/80 p-3">
                <div className="text-2xl font-black text-primary">AI</div>
                <div className="text-sm text-on-surface-variant">Actionable recommendations</div>
              </div>
            </div>

            <button className="flex items-center gap-2 rounded-full bg-primary-container px-6 py-3 font-semibold text-on-primary-container transition-all duration-300 hover:scale-105">Learn more <span>→</span></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganicFarmUI;