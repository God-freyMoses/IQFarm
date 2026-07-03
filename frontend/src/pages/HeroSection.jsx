import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    const handleScroll = () => setScrollPosition(window.scrollY);

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToDashboard = () => {
    const el = document.getElementById('dashboard-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const highlights = [
    { label: 'Live weather', value: '24' + '\u00B0' + 'C', detail: 'Light breeze' },
    { label: 'Disease alerts', value: '3', detail: 'Needs review' },
    { label: 'Field health', value: '98%', detail: 'Optimal' },
  ];

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: "url('/barn_field.webp')",
        backgroundPosition: `center ${scrollPosition * 0.5}px`,
      }}
    >
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white opacity-20 animate-float"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 15 + 10}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent"></div>

      <div className="relative z-10 flex h-screen items-center container mx-auto">
        <div className={`max-w-2xl p-6 text-white md:p-10 ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'} transition-all duration-1000`}>
          <p className={`mb-3 text-base font-semibold uppercase tracking-[0.28em] text-primary-container transition-all duration-700 delay-100 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            Precision agriculture, now intelligent
          </p>

          <h1 className={`mb-4 text-4xl font-black leading-tight text-white md:text-6xl transition-all duration-700 delay-200 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            IQFarm turns field data into confident decisions.
          </h1>

          <p className={`mb-8 max-w-xl text-sm leading-relaxed text-surface-bright md:text-base transition-all duration-700 delay-300 ${isLoaded ? 'translate-y-0 opacity-90' : 'translate-y-4 opacity-0'}`}>
            Scan crops, forecast weather, and monitor soil health from one calm, field-ready command center.
          </p>

          <div className={`flex flex-wrap gap-4 transition-all duration-700 delay-400 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            <button onClick={() => navigate('/disease-detection')} className="group relative overflow-hidden rounded-lg border-none bg-primary-container px-6 py-3 font-bold text-primary transition-all duration-300 hover:scale-105 hover:shadow-lg md:px-8">
              <span className="relative z-10">Start Crop Scan</span>
            </button>
            <button onClick={scrollToDashboard} className="rounded-lg border-2 border-white px-6 py-3 font-bold text-white transition-all duration-300 hover:bg-white hover:text-primary md:px-8">
              Explore Dashboard
            </button>
          </div>

          <div className={`mt-8 grid gap-3 sm:grid-cols-3 transition-all duration-700 delay-500 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            {highlights.map((item) => (
              <div key={item.label} className="rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
                <div className="text-xs uppercase tracking-[0.2em] text-surface-bright/80">{item.label}</div>
                <div className="mt-1 text-xl font-semibold text-white">{item.value}</div>
                <div className="text-sm text-primary-container">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={`absolute right-10 top-28 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm md:right-40 ${isLoaded ? 'translate-y-0 opacity-100 rotate-0' : 'translate-y-10 opacity-0 rotate-12'} transition-all duration-1000 delay-700`}>
          <div className="text-4xl font-black text-primary-container md:text-5xl">24/7</div>
          <div className="text-sm text-white md:text-base">Crop intelligence</div>
        </div>
      </div>
    </section>
  );
};

const styles = `
@keyframes float {
  0%, 100% { transform: translateY(0) translateX(0); }
  25% { transform: translateY(-20px) translateX(10px); }
  50% { transform: translateY(-10px) translateX(-15px); }
  75% { transform: translateY(-25px) translateX(15px); }
}

.animate-float {
  animation: float linear infinite;
}
`;

const StyleTag = () => <style dangerouslySetInnerHTML={{ __html: styles }} />;

const EnhancedHeroSection = () => (
  <>
    <StyleTag />
    <HeroSection />
  </>
);

export default EnhancedHeroSection;