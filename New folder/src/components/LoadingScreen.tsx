import { useEffect, useState } from 'react';

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-peacock-900/30 to-slate-900 flex items-center justify-center z-50 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-saffron-500/10 rounded-full blur-3xl animate-morph"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-peacock-500/10 rounded-full blur-3xl animate-morph" style={{ animationDelay: '4s' }}></div>
        
        {/* Rotating rings */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-saffron-500/10 rounded-full animate-rotate" style={{ animationDuration: '20s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-peacock-500/10 rounded-full animate-rotate-reverse" style={{ animationDuration: '15s' }}></div>
      </div>

      <div className="text-center relative z-10">
        {/* Animated Logo */}
        <div className="relative w-36 h-36 mx-auto mb-8">
          {/* Outer glow ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-saffron-500 to-peacock-500 animate-pulse-glow opacity-50 blur-xl"></div>
          
          {/* Rotating gradient ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-saffron-500 via-peacock-500 to-saffron-500 animate-rotate p-1" style={{ animationDuration: '3s' }}>
            <div className="w-full h-full rounded-full bg-slate-900"></div>
          </div>
          
          {/* Inner circle with logo */}
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border border-white/10">
            <span className="font-playfair text-5xl font-bold gradient-text">K</span>
          </div>
          
          {/* Orbiting dot */}
          <div className="absolute inset-0 animate-rotate" style={{ animationDuration: '2s' }}>
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-saffron-500 rounded-full shadow-lg shadow-saffron-500/50"></div>
          </div>
        </div>
        
        {/* Loading Text */}
        <h2 className="font-playfair text-3xl text-white mb-2 animate-text-glow">Kanha Wear</h2>
        <p className="text-slate-400 text-sm mb-8 tracking-widest uppercase">Divine Fashion</p>
        
        {/* Progress Bar */}
        <div className="w-64 mx-auto">
          <div className="h-1 bg-slate-800 rounded-full overflow-hidden mb-2">
            <div 
              className="h-full bg-gradient-to-r from-saffron-500 via-peacock-500 to-saffron-500 rounded-full transition-all duration-300 animate-gradient"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-slate-500">
            <span>Loading...</span>
            <span>{progress}%</span>
          </div>
        </div>
        
        {/* Loading dots */}
        <div className="flex justify-center gap-2 mt-6">
          {[0, 1, 2].map((i) => (
            <div 
              key={i}
              className="w-2 h-2 rounded-full bg-saffron-500 animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
