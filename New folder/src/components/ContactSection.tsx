import { useEffect, useRef, useState } from 'react';

export function ContactSection() {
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

  const emailSubject = encodeURIComponent('Order Inquiry - Kanha Wear');
  const emailBody = encodeURIComponent('Hello Kanha Wear Team,\n\nI am interested in placing an order. Please share more details about your products.\n\nProduct(s) I am interested in:\n- \n\nMy Details:\nName: \nPhone: \nAddress: \n\nThank you!');
  const emailLink = `mailto:contact@kanhawear.in?subject=${emailSubject}&body=${emailBody}`;

  const customDesignSubject = encodeURIComponent('Custom Design Request - Kanha Wear');
  const customDesignBody = encodeURIComponent('Hello Kanha Wear Team,\n\nI would like to request a custom design.\n\nDesign Description:\n- \n\nReference (if any):\n- \n\nMy Details:\nName: \nPhone: \nAddress: \n\nThank you!');
  const customDesignEmailLink = `mailto:contact@kanhawear.in?subject=${customDesignSubject}&body=${customDesignBody}`;

  const whatsappMessage = encodeURIComponent("Hi! I'm interested in ordering from Kanha Wear. Please share more details about your divine fashion collection!");
  const whatsappLink = `https://wa.me/916353373418?text=${whatsappMessage}`;

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800 via-saffron-900/10 to-slate-900 particles-bg"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-peacock-500/50 to-transparent"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-80 h-80 bg-saffron-500/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-peacock-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
      
      {/* Floating icons */}
      <div className="absolute top-1/4 left-[10%] opacity-10 animate-float-slow">
        <span className="text-6xl">✉️</span>
      </div>
      <div className="absolute bottom-1/4 right-[10%] opacity-10 animate-float" style={{ animationDelay: '2s' }}>
        <span className="text-6xl">📞</span>
      </div>

      <div className="relative container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-flex items-center gap-2 px-5 py-2 glass-glow rounded-full text-saffron-400 text-sm font-medium mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-saffron-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-saffron-500"></span>
            </span>
            Get In Touch
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Direct Order & <span className="gradient-text">Custom Design</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Ready to embrace divine fashion? Contact us directly to place orders or request custom designs. We're here to help you look your spiritual best!
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-saffron-500 to-peacock-500 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left - Contact Info */}
          <div className={`${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="glass-glow rounded-3xl p-8 md:p-10">
              <h3 className="font-playfair text-2xl text-white font-semibold mb-8 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-gradient-to-r from-saffron-500 to-peacock-500 flex items-center justify-center text-lg">📋</span>
                Contact Information
              </h3>

              {/* Contact Cards */}
              <div className="space-y-4">
                {/* Email */}
                <a
                  href={emailLink}
                  className="group flex items-start gap-4 p-5 rounded-2xl bg-slate-800/50 hover:bg-saffron-500/10 border border-transparent hover:border-saffron-500/30 transition-all duration-300 card-hover cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-saffron-500 to-saffron-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-saffron-500/30">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-400 text-sm mb-1">Email Us</p>
                    <span className="text-white font-medium group-hover:text-saffron-400 transition-colors text-lg">
                      contact@kanhawear.in
                    </span>
                    <p className="text-slate-500 text-xs mt-1 group-hover:text-slate-400 transition-colors">Click to send email →</p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+916353373418"
                  className="group flex items-start gap-4 p-5 rounded-2xl bg-slate-800/50 hover:bg-peacock-500/10 border border-transparent hover:border-peacock-500/30 transition-all duration-300 card-hover cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-peacock-500 to-peacock-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-peacock-500/30">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-400 text-sm mb-1">Phone / WhatsApp</p>
                    <span className="text-white font-medium group-hover:text-peacock-400 transition-colors text-lg">
                      +91 63533 73418
                    </span>
                    <p className="text-slate-500 text-xs mt-1 group-hover:text-slate-400 transition-colors">Click to call →</p>
                  </div>
                </a>

                {/* Website */}
                <a
                  href="https://kanhawear.qzz.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 p-5 rounded-2xl bg-slate-800/50 hover:bg-green-500/10 border border-transparent hover:border-green-500/30 transition-all duration-300 card-hover cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-green-500/30">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-400 text-sm mb-1">Reference Products</p>
                    <span className="text-white font-medium group-hover:text-green-400 transition-colors text-lg">
                      kanhawear.qzz.io
                    </span>
                    <p className="text-slate-500 text-xs mt-1 group-hover:text-slate-400 transition-colors">Click to view products →</p>
                  </div>
                </a>
              </div>

              {/* Note */}
              <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-saffron-500/10 to-peacock-500/10 border border-saffron-500/20">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    <span className="text-saffron-400 font-semibold">Tip:</span> For custom designs or reference products, visit{' '}
                    <a href="https://kanhawear.qzz.io" target="_blank" rel="noopener noreferrer" className="text-peacock-400 underline hover:text-peacock-300 transition-colors">
                      kanhawear.qzz.io
                    </a>{' '}
                    or <a href={customDesignEmailLink} className="text-saffron-400 underline hover:text-saffron-300 transition-colors">email us</a> your requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - CTA Buttons */}
          <div className={`${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
            <div className="glass-glow rounded-3xl p-8 md:p-10">
              <h3 className="font-playfair text-2xl text-white font-semibold mb-2 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-gradient-to-r from-peacock-500 to-saffron-500 flex items-center justify-center text-lg">🛒</span>
                Ready to Order?
              </h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Choose your preferred way to connect with us. We respond promptly to all inquiries!
              </p>

              {/* CTA Buttons */}
              <div className="space-y-4">
                {/* Email Button */}
                <a
                  href={emailLink}
                  className="btn-ripple btn-glow magnetic-btn flex items-center justify-between w-full py-5 px-6 bg-gradient-to-r from-saffron-500 to-saffron-600 text-white rounded-2xl font-semibold hover:shadow-2xl hover:shadow-saffron-500/40 transform hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <span className="block text-lg">Email Us</span>
                      <span className="block text-xs text-saffron-200 opacity-80">contact@kanhawear.in</span>
                    </div>
                  </div>
                  <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>

                {/* WhatsApp Button */}
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ripple btn-glow magnetic-btn flex items-center justify-between w-full py-5 px-6 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl font-semibold hover:shadow-2xl hover:shadow-green-500/40 transform hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                    </div>
                    <div className="text-left">
                      <span className="block text-lg">WhatsApp Now</span>
                      <span className="block text-xs text-green-200 opacity-80">+91 63533 73418</span>
                    </div>
                  </div>
                  <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>

                {/* Call Button */}
                <a
                  href="tel:+916353373418"
                  className="btn-ripple btn-glow magnetic-btn flex items-center justify-between w-full py-5 px-6 bg-gradient-to-r from-peacock-500 to-peacock-600 text-white rounded-2xl font-semibold hover:shadow-2xl hover:shadow-peacock-500/40 transform hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <span className="block text-lg">Call Now</span>
                      <span className="block text-xs text-peacock-200 opacity-80">+91 63533 73418</span>
                    </div>
                  </div>
                  <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>

              {/* Custom Design CTA */}
              <div className="mt-8 text-center">
                <div className="inline-flex items-center gap-3 text-slate-400 mb-4">
                  <span className="w-12 h-px bg-gradient-to-r from-transparent to-slate-600"></span>
                  <span className="text-sm">Need something special?</span>
                  <span className="w-12 h-px bg-gradient-to-l from-transparent to-slate-600"></span>
                </div>
                <a
                  href={customDesignEmailLink}
                  className="inline-flex items-center gap-3 px-6 py-3 glass hover:glass-glow rounded-full text-saffron-400 hover:text-saffron-300 transition-all font-medium group"
                >
                  <svg className="w-5 h-5 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                  <span>Request Custom Design via Email</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              {[
                { icon: '🛡️', text: 'Secure', desc: 'Payments' },
                { icon: '✅', text: 'Trusted', desc: 'By 100+ customers' },
                { icon: '💯', text: 'Quality', desc: 'Guaranteed' },
              ].map((badge, index) => (
                <div key={index} className="glass rounded-xl p-4 text-center card-hover">
                  <div className="text-3xl mb-2">{badge.icon}</div>
                  <p className="text-white text-sm font-medium">{badge.text}</p>
                  <p className="text-slate-500 text-xs">{badge.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
