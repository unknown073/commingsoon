import { useEffect, useRef, useState } from 'react';

export function DeliverySection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="delivery" ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 particles-bg"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-saffron-500/50 to-transparent"></div>
      
      {/* Decorative Map Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
          <div className="absolute inset-0 border-2 border-dashed border-saffron-500 rounded-full animate-rotate" style={{ animationDuration: '60s' }}></div>
          <div className="absolute inset-20 border-2 border-dashed border-peacock-500 rounded-full animate-rotate-reverse" style={{ animationDuration: '45s' }}></div>
          <div className="absolute inset-40 border-2 border-dashed border-saffron-500 rounded-full animate-rotate" style={{ animationDuration: '30s' }}></div>
        </div>
      </div>
      
      {/* Floating delivery icons */}
      <div className="absolute top-20 left-[15%] opacity-20 animate-float-slow text-5xl">📦</div>
      <div className="absolute bottom-32 right-[15%] opacity-20 animate-float text-5xl" style={{ animationDelay: '2s' }}>🚚</div>

      <div className="relative container mx-auto px-4 md:px-8">
        <div className={`max-w-4xl mx-auto ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {/* Main Card */}
          <div className="glass-glow rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            {/* Glow Effects */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-80 h-80 bg-saffron-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-60 h-60 bg-peacock-500/10 rounded-full blur-3xl"></div>
            
            <div className="relative">
              {/* Icon */}
              <div className="w-28 h-28 mx-auto mb-8 rounded-full bg-gradient-to-r from-saffron-500 to-peacock-500 flex items-center justify-center animate-pulse-glow relative">
                <span className="text-5xl">🚚</span>
                {/* Orbiting delivery icon */}
                <div className="absolute inset-0 animate-rotate" style={{ animationDuration: '8s' }}>
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                    <span className="text-xl">📍</span>
                  </div>
                </div>
              </div>

              {/* Section Header */}
              <span className="inline-flex items-center gap-2 px-5 py-2 glass rounded-full text-saffron-400 text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Delivery Information
              </span>
              
              <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
                Currently Delivering in
              </h2>
              <div className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold gradient-text mb-8">
                Kadi, Gujarat
              </div>

              {/* Location Badge */}
              <div className="inline-flex items-center gap-4 glass-glow px-8 py-5 rounded-2xl mb-10 card-hover">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center animate-bounce-subtle shadow-lg shadow-green-500/30">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold text-lg">📍 Kadi, Gujarat, India</p>
                  <p className="text-green-400 text-sm flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Active Delivery Zone
                  </p>
                </div>
              </div>

              {/* Expansion Notice */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 glass rounded-2xl p-4 max-w-lg mx-auto">
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-10 h-10 rounded-full bg-peacock-500/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-peacock-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <span className="text-sm">Expansion to more locations coming soon!</span>
                </div>
              </div>

              {/* Delivery Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: '🎁', title: 'Free Delivery', desc: 'Within Kadi City', color: 'saffron' },
                  { icon: '⚡', title: 'Fast Shipping', desc: 'Same Day Available', color: 'peacock' },
                  { icon: '📦', title: 'Secure Packaging', desc: 'Premium Quality', color: 'green' },
                ].map((feature, index) => (
                  <div 
                    key={index} 
                    className={`glass rounded-2xl p-5 card-hover border border-transparent hover:border-${feature.color}-500/30`}
                    style={{ animationDelay: `${0.8 + index * 0.1}s` }}
                  >
                    <div className="text-4xl mb-3">{feature.icon}</div>
                    <p className="text-white font-semibold">{feature.title}</p>
                    <p className="text-slate-400 text-sm">{feature.desc}</p>
                  </div>
                ))}
              </div>

              {/* Contact for delivery queries */}
              <div className="mt-10 p-5 rounded-2xl bg-gradient-to-r from-saffron-500/10 to-peacock-500/10 border border-saffron-500/20">
                <p className="text-slate-300 text-sm">
                  <span className="text-saffron-400 font-semibold">💡 Note:</span> For delivery queries outside Kadi, please{' '}
                  <a 
                    href="https://wa.me/916353373418?text=Hi!%20I%20want%20to%20inquire%20about%20delivery%20to%20my%20location."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-400 underline hover:text-green-300 transition-colors"
                  >
                    WhatsApp us
                  </a>
                  {' '}to discuss options.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
