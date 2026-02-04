import { useState, useEffect } from 'react';

export function HeroSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const launchDate = new Date();
    launchDate.setDate(launchDate.getDate() + 30);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate.getTime() - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const emailSubject = encodeURIComponent('Order Inquiry - Kanha Wear');
  const emailBody = encodeURIComponent('Hello Kanha Wear Team,\n\nI am interested in placing an order. Please share more details about your products.\n\nThank you!');
  const emailLink = `mailto:contact@kanhawear.in?subject=${emailSubject}&body=${emailBody}`;

  const whatsappMessage = encodeURIComponent("Hi! I'm interested in ordering from Kanha Wear. Please share more details about your divine fashion collection!");
  const whatsappLink = `https://wa.me/916353373418?text=${whatsappMessage}`;

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 particles-bg">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-peacock-900/30 to-slate-900"></div>
        
        {/* Floating Orbs with parallax */}
        <div 
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-saffron-500/20 to-saffron-600/10 rounded-full blur-3xl animate-morph"
          style={{ transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)` }}
        ></div>
        <div 
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-r from-peacock-500/20 to-peacock-600/10 rounded-full blur-3xl animate-morph"
          style={{ animationDelay: '4s', transform: `translate(${mousePosition.x * -0.3}px, ${mousePosition.y * -0.3}px)` }}
        ></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-saffron-500/5 to-peacock-500/5 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Decorative rings */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-saffron-500/10 rounded-full animate-rotate" style={{ animationDuration: '60s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-peacock-500/10 rounded-full animate-rotate-reverse" style={{ animationDuration: '45s' }}></div>
        
        {/* Floating decorative elements */}
        <div className="absolute top-20 right-[10%] opacity-20 animate-float-slow">
          <svg width="80" height="80" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="45" stroke="url(#featherGrad)" strokeWidth="1"/>
            <circle cx="50" cy="50" r="30" stroke="url(#featherGrad)" strokeWidth="1"/>
            <circle cx="50" cy="50" r="15" fill="url(#featherGrad)"/>
            <defs>
              <linearGradient id="featherGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0097a7"/>
                <stop offset="100%" stopColor="#ff8c1a"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="absolute bottom-32 left-[15%] opacity-20 animate-float" style={{ animationDelay: '2s' }}>
          <svg width="60" height="60" viewBox="0 0 100 100" fill="none">
            <path d="M50 10 L55 45 L90 50 L55 55 L50 90 L45 55 L10 50 L45 45 Z" fill="url(#starGrad)"/>
            <defs>
              <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff8c1a"/>
                <stop offset="100%" stopColor="#0097a7"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Coming Soon Badge */}
        <div className="inline-flex items-center gap-3 px-5 py-2.5 glass-glow rounded-full mb-8 animate-fade-in-down">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-saffron-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-saffron-500"></span>
          </span>
          <span className="text-saffron-300 text-sm font-medium tracking-wide">Website Under Development</span>
        </div>

        {/* Main Heading */}
        <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <span className="gradient-text animate-text-glow">Kanha Wear</span>
        </h1>
        <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <span className="inline-block text-3xl md:text-4xl lg:text-5xl text-slate-300 font-playfair font-light tracking-wide">
            Coming Soon
          </span>
        </div>

        {/* Subheading */}
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-8 mt-6 animate-fade-in-up leading-relaxed" style={{ animationDelay: '0.4s' }}>
          Divine fashion inspired by <span className="text-peacock-400 font-medium">Kanha</span>. 
          Premium Krishna-inspired clothes and accessories crafted with devotion and love.
        </p>

        {/* Maintenance Message */}
        <div className="glass-glow rounded-2xl p-5 max-w-xl mx-auto mb-10 animate-fade-in-up border-l-4 border-saffron-500" style={{ animationDelay: '0.5s' }}>
          <div className="flex items-start gap-3">
            <span className="text-2xl">🛠️</span>
            <p className="text-slate-300 text-sm text-left leading-relaxed">
              Our webstore is currently under maintenance. You can still place orders directly via <span className="text-saffron-400 font-medium">Email</span> or <span className="text-green-400 font-medium">WhatsApp</span>!
            </p>
          </div>
        </div>

        {/* Countdown Timer */}
        <div className="flex justify-center gap-3 md:gap-6 mb-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          {[
            { value: timeLeft.days, label: 'Days' },
            { value: timeLeft.hours, label: 'Hours' },
            { value: timeLeft.minutes, label: 'Minutes' },
            { value: timeLeft.seconds, label: 'Seconds' },
          ].map((item, index) => (
            <div 
              key={index} 
              className="glass-glow rounded-2xl p-4 md:p-6 min-w-[70px] md:min-w-[100px] card-hover animate-border-glow"
            >
              <div className="font-playfair text-3xl md:text-5xl font-bold gradient-text-static">
                {String(item.value).padStart(2, '0')}
              </div>
              <div className="text-slate-400 text-xs md:text-sm mt-2 font-medium tracking-wide">{item.label}</div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          {/* Email Order Button */}
          <a
            href={emailLink}
            className="btn-ripple btn-glow magnetic-btn w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-saffron-500 to-saffron-600 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-saffron-500/40 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <svg className="w-5 h-5 group-hover:animate-bounce-subtle" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>Order via Email</span>
            <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          
          {/* WhatsApp Button */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ripple btn-glow magnetic-btn w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-green-500/40 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <svg className="w-5 h-5 group-hover:animate-bounce-subtle" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            <span>WhatsApp Order</span>
          </a>
          
          {/* View Products Button */}
          <a
            href="https://kanhawear.qzz.io"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ripple magnetic-btn w-full sm:w-auto px-8 py-4 glass hover:glass-glow text-white rounded-full font-semibold transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <svg className="w-5 h-5 group-hover:animate-bounce-subtle" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span>View Products</span>
          </a>
        </div>

        {/* Quick Contact Info */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 animate-fade-in-up" style={{ animationDelay: '1s' }}>
          <a 
            href={emailLink}
            className="flex items-center gap-2 text-slate-400 hover:text-saffron-400 transition-colors group"
          >
            <span className="w-8 h-8 rounded-full glass flex items-center justify-center group-hover:bg-saffron-500/20 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </span>
            <span className="text-sm underline-animation">contact@kanhawear.in</span>
          </a>
          <a 
            href="tel:+916353373418"
            className="flex items-center gap-2 text-slate-400 hover:text-peacock-400 transition-colors group"
          >
            <span className="w-8 h-8 rounded-full glass flex items-center justify-center group-hover:bg-peacock-500/20 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </span>
            <span className="text-sm underline-animation">+91 63533 73418</span>
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <a href="#about" className="flex flex-col items-center gap-2 text-slate-400 hover:text-saffron-400 transition-colors group">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <div className="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce"></span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
