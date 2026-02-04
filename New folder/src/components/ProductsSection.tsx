import { useEffect, useRef, useState } from 'react';

export function ProductsSection() {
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

  const products = [
    {
      category: 'Kanha Clothes',
      emoji: '👔',
      color: 'saffron',
      items: [
        { name: 'cotton dress', tagline: 'Crafted with devotion', icon: '🪷' },
        { name: 'multi color dress', tagline: 'Traditional elegance', icon: '✨' },
        { name: 'custom dress', tagline: 'Divine melodies in fabric', icon: '🎵' },
      ]
    },
    {
      category: 'Accessories',
      emoji: '✨',
      color: 'peacock',
      items: [
        { name: 'Gajra', tagline: 'Symbol of beauty', icon: '🦚' },
        { name: 'Heart shape kechain', tagline: 'Blessed ornament', icon: '📿' },
        { name: 'custom braclet', tagline: 'Spiritual accessory', icon: '💫' },
      ]
    }
  ];

  return (
    <section id="products" ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800 via-peacock-900/20 to-slate-900 particles-bg"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-peacock-500/50 to-transparent"></div>
      
      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-saffron-500 rounded-full animate-rotate" style={{ animationDuration: '60s' }}></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 border border-peacock-500 rounded-full animate-rotate-reverse" style={{ animationDuration: '45s' }}></div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-20 right-[15%] opacity-20 animate-float-slow text-6xl">🦚</div>
      <div className="absolute bottom-32 left-[10%] opacity-20 animate-float text-5xl" style={{ animationDelay: '2s' }}>🪷</div>

      <div className="relative container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-flex items-center gap-2 px-5 py-2 glass-glow rounded-full text-peacock-400 text-sm font-medium mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-peacock-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-peacock-500"></span>
            </span>
            Coming Soon
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Products & <span className="gradient-text">Accessories</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Discover our divine collection of Kanha-inspired fashion. Each piece is designed to bring you closer to the divine.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-saffron-500 to-peacock-500 mx-auto rounded-full mt-6"></div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {products.map((category, catIndex) => (
            <div
              key={catIndex}
              className={`${isVisible ? (catIndex === 0 ? 'animate-slide-in-left' : 'animate-slide-in-right') : 'opacity-0'}`}
              style={{ animationDelay: `${0.2 + catIndex * 0.2}s` }}
            >
              <div className="glass-glow rounded-3xl p-6 md:p-8 h-full">
                <h3 className="font-playfair text-2xl text-white font-semibold mb-6 flex items-center gap-3">
                  <span className={`w-12 h-12 rounded-full bg-gradient-to-r ${
                    category.color === 'saffron' 
                      ? 'from-saffron-500 to-saffron-600' 
                      : 'from-peacock-500 to-peacock-600'
                  } flex items-center justify-center text-xl shadow-lg ${
                    category.color === 'saffron' 
                      ? 'shadow-saffron-500/30' 
                      : 'shadow-peacock-500/30'
                  }`}>
                    {category.emoji}
                  </span>
                  {category.category}
                </h3>
                
                <div className="space-y-4">
                  {category.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className={`group relative overflow-hidden rounded-2xl bg-slate-800/50 hover:bg-slate-700/50 transition-all duration-300 card-hover border border-transparent hover:border-${category.color}-500/30`}
                    >
                      {/* Product Card */}
                      <div className="flex items-center gap-4 p-4">
                        <div className={`w-20 h-20 rounded-xl bg-gradient-to-br ${
                          category.color === 'saffron'
                            ? 'from-saffron-500/30 to-saffron-600/20'
                            : 'from-peacock-500/30 to-peacock-600/20'
                        } flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform`}>
                          <div className="absolute inset-0 skeleton"></div>
                          <span className="relative z-10 text-3xl">{item.icon}</span>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-white font-medium mb-1 group-hover:text-saffron-300 transition-colors">{item.name}</h4>
                          <p className={`text-sm ${category.color === 'saffron' ? 'text-saffron-400' : 'text-peacock-400'} italic`}>"{item.tagline}"</p>
                          <div className="mt-2 inline-flex items-center gap-2 text-xs text-slate-500">
                            <span className="relative flex h-2 w-2">
                              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${category.color === 'saffron' ? 'bg-saffron-500' : 'bg-peacock-500'} opacity-75`}></span>
                              <span className={`relative inline-flex rounded-full h-2 w-2 ${category.color === 'saffron' ? 'bg-saffron-500' : 'bg-peacock-500'}`}></span>
                            </span>
                            Coming Soon
                          </div>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <svg className={`w-5 h-5 ${category.color === 'saffron' ? 'text-saffron-500' : 'text-peacock-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                      
                      {/* Hover Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${
                        category.color === 'saffron'
                          ? 'from-saffron-500/5 to-saffron-600/10'
                          : 'from-peacock-500/5 to-peacock-600/10'
                      } opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Taglines */}
        <div className={`flex flex-wrap justify-center gap-4 mb-12 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
          {[
            { text: 'Crafted with devotion', icon: '🙏' },
            { text: 'Tradition meets modern design', icon: '✨' },
            { text: 'Divine fashion for the devoted', icon: '🦚' }
          ].map((tagline, index) => (
            <span key={index} className="glass-glow px-6 py-3 rounded-full text-slate-300 italic flex items-center gap-2 card-hover">
              <span>{tagline.icon}</span>
              "{tagline.text}"
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className={`text-center ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.8s' }}>
          <div className="glass-glow rounded-3xl p-8 max-w-2xl mx-auto">
            <div className="text-4xl mb-4">🛍️</div>
            <h3 className="font-playfair text-xl text-white font-semibold mb-2">Want to see our current collection?</h3>
            <p className="text-slate-400 mb-6">
              Visit our reference store to explore available products and designs
            </p>
            <a
              href="https://kanhawear.qzz.io"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ripple btn-glow magnetic-btn inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-peacock-500 to-peacock-600 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-peacock-500/40 transform hover:-translate-y-1 transition-all duration-300 group"
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              <span>View Products at kanhawear.qzz.io</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
