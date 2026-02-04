import { useEffect, useRef, useState } from 'react';

export function AboutSection() {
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

  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: 'Devotion',
      description: 'Every piece is crafted with love and devotion to Lord Krishna',
      color: 'saffron'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      title: 'Premium Quality',
      description: 'Finest fabrics and materials for unmatched comfort and style',
      color: 'peacock'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Tradition',
      description: 'Honoring ancient traditions through modern design language',
      color: 'saffron'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: 'Modern Design',
      description: 'Contemporary aesthetics meeting timeless spirituality',
      color: 'peacock'
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 particles-bg"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-saffron-500/50 to-transparent"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-peacock-500/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-saffron-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
      
      {/* Floating decorative shapes */}
      <div className="absolute top-1/4 right-[15%] opacity-10 animate-float-slow">
        <div className="w-20 h-20 border-2 border-saffron-500 rounded-full"></div>
      </div>
      <div className="absolute bottom-1/4 left-[10%] opacity-10 animate-float" style={{ animationDelay: '2s' }}>
        <div className="w-16 h-16 border-2 border-peacock-500 rotate-45"></div>
      </div>

      <div className="relative container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-flex items-center gap-2 px-5 py-2 glass-glow rounded-full text-saffron-400 text-sm font-medium mb-4">
            <span className="text-lg">🙏</span>
            Our Story
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            About <span className="gradient-text">Kanha Wear</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-saffron-500 to-peacock-500 mx-auto rounded-full"></div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Story */}
          <div className={`${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="glass-glow rounded-3xl p-8 md:p-10 relative overflow-hidden">
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-saffron-500/10 to-transparent"></div>
              
              <h3 className="font-playfair text-2xl md:text-3xl text-white font-semibold mb-6 flex items-center gap-3">
                <span className="w-12 h-12 rounded-full bg-gradient-to-r from-saffron-500 to-peacock-500 flex items-center justify-center text-xl">✨</span>
                Where Devotion Meets Fashion
              </h3>
              <div className="space-y-5 text-slate-300 leading-relaxed">
                <p className="relative pl-4 border-l-2 border-saffron-500/50">
                  <span className="text-saffron-400 font-semibold">Kanha Wear</span> was born from a deep reverence for Lord Krishna and a passion for creating fashion that speaks to the soul. We believe that devotion can be expressed in the way we present ourselves to the world.
                </p>
                <p className="relative pl-4 border-l-2 border-peacock-500/50">
                  Our collection features <span className="text-peacock-400 font-medium">premium Kanha-inspired clothes and accessories</span> that blend traditional Indian aesthetics with contemporary design sensibilities. Each piece tells a story of divine love and spiritual beauty.
                </p>
                <p className="relative pl-4 border-l-2 border-saffron-500/50">
                  From intricately designed kurtas to elegant accessories adorned with peacock feather motifs and flute-inspired elements, every creation is a tribute to the eternal charm of Kanha.
                </p>
              </div>
              
              {/* Brand promise */}
              <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-saffron-500/10 to-peacock-500/10 border border-saffron-500/20">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-saffron-500 to-peacock-500 flex items-center justify-center flex-shrink-0 animate-pulse-glow">
                    <span className="text-3xl">🙏</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-lg">Crafted with Love & Devotion</p>
                    <p className="text-slate-400 text-sm">Premium quality, divine designs, spiritual elegance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Features */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
            {features.map((feature, index) => (
              <div
                key={index}
                className={`glass rounded-2xl p-6 card-hover group cursor-pointer border border-transparent hover:border-${feature.color}-500/30`}
                style={{ animationDelay: `${0.5 + index * 0.1}s` }}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${
                  feature.color === 'saffron' 
                    ? 'from-saffron-500/20 to-saffron-500/10 group-hover:from-saffron-500/40 group-hover:to-saffron-500/20' 
                    : 'from-peacock-500/20 to-peacock-500/10 group-hover:from-peacock-500/40 group-hover:to-peacock-500/20'
                } flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110`}>
                  <span className={`${feature.color === 'saffron' ? 'text-saffron-400' : 'text-peacock-400'} group-hover:scale-110 transition-transform`}>
                    {feature.icon}
                  </span>
                </div>
                <h4 className="font-playfair text-xl text-white font-semibold mb-2 group-hover:text-saffron-300 transition-colors">{feature.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                
                {/* Hover indicator */}
                <div className={`mt-4 flex items-center gap-2 text-xs ${feature.color === 'saffron' ? 'text-saffron-500' : 'text-peacock-500'} opacity-0 group-hover:opacity-100 transition-opacity`}>
                  <span className="w-4 h-px bg-current"></span>
                  <span>Learn more</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.8s' }}>
          {[
            { number: '100+', label: 'Happy Customers', icon: '😊' },
            { number: '50+', label: 'Unique Designs', icon: '👔' },
            { number: '5⭐', label: 'Customer Rating', icon: '⭐' },
            { number: '24/7', label: 'Support Available', icon: '💬' },
          ].map((stat, index) => (
            <div key={index} className="glass rounded-2xl p-5 text-center card-hover">
              <span className="text-3xl mb-2 block">{stat.icon}</span>
              <div className="font-playfair text-2xl md:text-3xl font-bold gradient-text-static mb-1">{stat.number}</div>
              <div className="text-slate-400 text-xs md:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
