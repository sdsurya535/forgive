
import React, { useEffect, useState } from 'react';
import { Heart, ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import canvasConfetti from 'canvas-confetti';

import { ParallaxSection } from './components/ParallaxSection';
import { Typewriter } from './components/Typewriter';
import { PromiseCard } from './components/PromiseCard';
import { GalaxyBackground } from './components/GalaxyBackground';
import { TIMELINE_DATA, PROMISES, LETTER_CONTENT } from './constants';

const App: React.FC = () => {
  const [isForgiven, setIsForgiven] = useState(false);

  const handleForgive = () => {
    setIsForgiven(true);
    
    // Initial blast
    canvasConfetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ffffff', '#bf953f', '#fcf6ba'],
      gravity: 0.8,
      scalar: 1.2
    });
    
    // Floating sparkles
    const end = Date.now() + (3 * 1000);
    const frame = () => {
      canvasConfetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#bf953f', '#ffffff']
      });
      canvasConfetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#bf953f', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <div className={`min-h-screen transition-colors duration-[3000ms] ${isForgiven ? 'bg-slate-50' : 'bg-transparent'} text-slate-100 selection:bg-gold-500/30 selection:text-white`}>
      <GalaxyBackground />

      <motion.section 
        className="h-screen flex flex-col items-center justify-center relative px-6 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="space-y-8"
        >
          <Heart className="mx-auto text-gold-500/40 w-16 h-16 mb-8 animate-pulse shadow-[0_0_20px_rgba(191,149,63,0.3)]" />
          <h1 className="text-5xl md:text-8xl font-serif gold-text tracking-tighter leading-none">
            In the vastness <br/>of us.
          </h1>
          <p className="max-w-md mx-auto text-slate-400 font-light tracking-[0.15em] text-lg italic opacity-70">
            A small journey through what was, and what I hope can be again.
          </p>
        </motion.div>
        
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 flex flex-col items-center text-slate-500 opacity-40"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] mb-2">Drift deeper</span>
          <ChevronDown size={20} />
        </motion.div>
      </motion.section>

      <section className="space-y-0">
        {TIMELINE_DATA.map((item) => (
          <ParallaxSection 
            key={item.id}
            imageUrl={item.imageUrl}
            caption={item.caption}
            hasSound={item.hasSound}
          />
        ))}
      </section>

      <motion.section 
        {...fadeInUp}
        viewport={{ amount: 0.4 }}
        className="py-64 px-6 flex justify-center bg-black/40 backdrop-blur-sm"
      >
        <div className="max-w-2xl w-full border-l border-gold-500/20 pl-12 py-8 relative">
          <div className="absolute top-0 left-[-1px] w-[1px] h-20 bg-gradient-to-b from-gold-500 to-transparent"></div>
          <span className="text-[10px] uppercase tracking-[0.8em] text-gold-500/60 mb-12 block">A handwritten regret</span>
          <Typewriter text={LETTER_CONTENT} speed={25} />
        </div>
      </motion.section>

      <section className="py-64 px-6 bg-transparent relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            {...fadeInUp}
            className="text-center mb-24"
          >
            <h2 className="text-4xl font-serif text-white mb-6 italic">Constellations of Hope</h2>
            <p className="text-slate-500 font-light tracking-widest uppercase text-xs">Small steps toward rebuilding our sky.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {PROMISES.map((promise, index) => (
              <motion.div
                key={promise.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.8 }}
                viewport={{ once: false, amount: 0.2 }}
              >
                <PromiseCard key={promise.id} data={promise} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden"
      >
        {/* Animated Background for Final Section */}
        <AnimatePresence>
          {isForgiven && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 4, opacity: 1 }}
              transition={{ duration: 2, ease: "circOut" }}
              className="absolute z-0 w-screen h-screen bg-white rounded-full blur-[100px]"
            />
          )}
        </AnimatePresence>

        <div className="relative z-10 space-y-16">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="space-y-6"
          >
            <h2 className={`text-5xl md:text-7xl font-serif transition-colors duration-1000 leading-tight italic ${isForgiven ? 'text-slate-900' : 'text-white'}`}>
              {isForgiven ? "Thank you for" : "Forgive"} <br /> 
              <span className={isForgiven ? 'text-gold-600' : 'gold-text'}>
                {isForgiven ? "your light." : "the stars between us?"}
              </span>
            </h2>
            <p className={`max-w-sm mx-auto font-light leading-relaxed tracking-wide transition-colors duration-1000 ${isForgiven ? 'text-slate-600' : 'text-slate-500'}`}>
              {isForgiven 
                ? "The world feels bright again, and it's all because of you." 
                : "I am waiting here, at the end of the universe, for your hand."}
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            {!isForgiven ? (
              <motion.button 
                key="forgive-btn"
                onClick={handleForgive}
                exit={{ scale: 0, opacity: 0, filter: "blur(20px)" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative inline-flex items-center justify-center px-16 py-6 font-serif text-lg transition-all"
              >
                <span className="absolute inset-0 w-full h-full border border-gold-500/50 rounded-full group-hover:border-gold-500 transition-colors"></span>
                <div className="absolute inset-0 w-full h-full bg-gold-500/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="gold-text tracking-[0.3em] uppercase text-xs font-bold">I forgive you</span>
              </motion.button>
            ) : (
              <motion.div
                key="thank-you"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center">
                  <Sparkles className="text-gold-600 w-8 h-8 animate-pulse" />
                </div>
                <span className="text-gold-700 font-serif italic text-xl">Forever yours.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!isForgiven && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-950/10 rounded-full blur-[150px] -z-0"></div>
        )}
      </motion.section>

      <footer className={`py-16 text-center text-[9px] uppercase tracking-[0.6em] transition-colors duration-1000 border-t ${isForgiven ? 'text-slate-400 bg-white border-slate-200' : 'text-slate-700 bg-black/90 border-white/5 backdrop-blur-xl'}`}>
        Built with eternal hope &bull; {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;
