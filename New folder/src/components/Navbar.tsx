import { useState, useEffect } from 'react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['hero', 'about', 'products', 'delivery', 'contact'];
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Products', href: '#products', id: 'products' },
    { name: 'Delivery', href: '#delivery', id: 'delivery' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const emailSubject = encodeURIComponent('Order Inquiry - Kanha Wear');
  const emailBody = encodeURIComponent('Hello Kanha Wear Team,\n\nI am interested in placing an order.\n\nThank you!');
  const emailLink = `mailto:contact@kanhawear.in?subject=${emailSubject}&body=${emailBody}`;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'glass-dark py-3 shadow-lg shadow-black/20' : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 rounded-full bg-gradient-to-r from-saffron-500 to-peacock-500 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-saffron-500/30">
              <span className="font-playfair text-lg font-bold text-white">K</span>
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-saffron-500 to-peacock-500 opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-300"></div>
            </div>
            <div className="hidden sm:block">
              <span className="font-playfair text-xl text-white font-semibold block leading-tight">
                Kanha Wear
              </span>
              <span className="text-xs text-slate-400">Divine Fashion</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeSection === link.id 
                    ? 'text-saffron-400' 
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-saffron-500 rounded-full"></span>
                )}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={emailLink}
              className="px-5 py-2.5 glass rounded-full text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email
            </a>
            <a
              href="#contact"
              className="magnetic-btn px-6 py-2.5 bg-gradient-to-r from-saffron-500 to-saffron-600 text-white rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-saffron-500/30 transform hover:-translate-y-0.5 transition-all duration-300"
            >
              Order Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-11 h-11 rounded-full glass flex items-center justify-center text-white"
          >
            <div className="relative w-5 h-4">
              <span className={`absolute left-0 block w-5 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'}`}></span>
              <span className={`absolute left-0 top-1/2 -translate-y-1/2 block w-5 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 scale-0' : ''}`}></span>
              <span className={`absolute left-0 block w-5 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-500 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-[500px] mt-4' : 'max-h-0'
        }`}>
          <div className="glass-glow rounded-2xl p-5 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  activeSection === link.id 
                    ? 'bg-saffron-500/20 text-saffron-400' 
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {activeSection === link.id && (
                  <span className="w-1.5 h-1.5 rounded-full bg-saffron-500"></span>
                )}
                {link.name}
              </a>
            ))}
            
            <div className="pt-2 border-t border-slate-700/50 space-y-2">
              <a
                href={emailLink}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 glass rounded-xl text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Us
              </a>
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full py-3 bg-gradient-to-r from-saffron-500 to-saffron-600 text-white rounded-xl text-center font-semibold"
              >
                Order Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
