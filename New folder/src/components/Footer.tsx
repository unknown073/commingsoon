export function Footer() {
  const currentYear = new Date().getFullYear();

  const emailSubject = encodeURIComponent('Inquiry - Kanha Wear');
  const emailBody = encodeURIComponent('Hello Kanha Wear Team,\n\nI have an inquiry regarding...\n\nThank you!');
  const emailLink = `mailto:contact@kanhawear.in?subject=${emailSubject}&body=${emailBody}`;

  const footerLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Delivery', href: '#delivery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-slate-950 pt-16 pb-8 overflow-hidden">
      {/* Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-saffron-500/50 to-transparent"></div>
      
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-saffron-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-peacock-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-8 relative">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-saffron-500 to-peacock-500 flex items-center justify-center animate-pulse-glow">
                <span className="font-playfair text-2xl font-bold text-white">K</span>
              </div>
              <div>
                <h3 className="font-playfair text-2xl text-white font-semibold">Kanha Wear</h3>
                <p className="text-slate-400 text-sm">kanhawear.in</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Divine fashion inspired by Kanha. Premium Krishna-inspired clothes and accessories crafted with devotion and love.
            </p>
            
            {/* Social Links */}
            <div className="flex justify-center md:justify-start gap-3">
              <a
                href="https://wa.me/916353373418"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full glass flex items-center justify-center text-slate-400 hover:text-green-400 hover:bg-green-500/20 hover:scale-110 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <a
                href={emailLink}
                className="w-11 h-11 rounded-full glass flex items-center justify-center text-slate-400 hover:text-saffron-400 hover:bg-saffron-500/20 hover:scale-110 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
              <a
                href="tel:+916353373418"
                className="w-11 h-11 rounded-full glass flex items-center justify-center text-slate-400 hover:text-peacock-400 hover:bg-peacock-500/20 hover:scale-110 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="font-semibold text-white mb-6 flex items-center justify-center gap-2">
              <span className="w-8 h-px bg-gradient-to-r from-transparent to-saffron-500"></span>
              Quick Links
              <span className="w-8 h-px bg-gradient-to-l from-transparent to-saffron-500"></span>
            </h4>
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-400 hover:text-saffron-400 transition-colors text-sm underline-animation"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            
            {/* Reference Link */}
            <div className="mt-6">
              <a
                href="https://kanhawear.qzz.io"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-peacock-400 hover:text-peacock-300 hover:bg-peacock-500/10 transition-all text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                View Products
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="text-center md:text-right">
            <h4 className="font-semibold text-white mb-6 flex items-center justify-center md:justify-end gap-2">
              <span className="w-8 h-px bg-gradient-to-r from-transparent to-peacock-500"></span>
              Get In Touch
              <span className="w-8 h-px bg-gradient-to-l from-transparent to-peacock-500 hidden md:block"></span>
            </h4>
            <div className="space-y-3 text-sm">
              <p>
                <a 
                  href={emailLink}
                  className="text-slate-400 hover:text-saffron-400 transition-colors inline-flex items-center gap-2 justify-center md:justify-end w-full group"
                >
                  <span className="w-8 h-8 rounded-full glass flex items-center justify-center group-hover:bg-saffron-500/20 transition-colors">📧</span>
                  <span className="underline-animation">contact@kanhawear.in</span>
                </a>
              </p>
              <p>
                <a 
                  href="tel:+916353373418" 
                  className="text-slate-400 hover:text-peacock-400 transition-colors inline-flex items-center gap-2 justify-center md:justify-end w-full group"
                >
                  <span className="w-8 h-8 rounded-full glass flex items-center justify-center group-hover:bg-peacock-500/20 transition-colors">📞</span>
                  <span className="underline-animation">+91 63533 73418</span>
                </a>
              </p>
              <p>
                <a 
                  href="https://kanhawear.qzz.io" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-slate-400 hover:text-green-400 transition-colors inline-flex items-center gap-2 justify-center md:justify-end w-full group"
                >
                  <span className="w-8 h-8 rounded-full glass flex items-center justify-center group-hover:bg-green-500/20 transition-colors">🌐</span>
                  <span className="underline-animation">kanhawear.qzz.io</span>
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent mb-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center md:text-left">
            © {currentYear} <span className="text-saffron-500">Kanha Wear</span>. All rights reserved.
          </p>
          
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <span>Designed & Developed with</span>
            <span className="text-red-500 animate-pulse">❤️</span>
            <span>by</span>
            <span className="text-saffron-400 font-medium">Harshvardhan Singh</span>
          </div>
        </div>

        {/* Coming Soon Notice */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-3 glass px-5 py-3 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-saffron-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-saffron-500"></span>
            </span>
            <span className="text-slate-400 text-xs">Website under development • Full store launching soon</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
