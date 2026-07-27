import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 w-full z-50 backdrop-blur-md border-b border-outline-variant/30 transition-all duration-300 ${scrolled ? 'bg-surface shadow-md' : 'bg-surface/90'}`}>
        <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-4">
            <Menu className="text-primary cursor-pointer md:hidden active:scale-90 transition-transform" size={28} onClick={() => setMobileMenuOpen(true)} />
            <motion.div 
              className="flex items-center gap-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
            >
              <div className="h-16 w-16 md:h-20 md:w-20 lg:h-24 lg:w-24 overflow-hidden flex items-start justify-center relative rounded-full bg-surface shadow-[0_0_20px_rgba(115,92,0,0.4)] border border-primary/30 shrink-0">
                <motion.img 
                  alt="Samaleswari Tent House (STK) Logo" 
                  className="h-24 md:h-28 lg:h-36 max-w-none object-top -mt-2 md:-mt-3 drop-shadow-xl" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXzPZmLeOSYFKenCT6yOf1nLwp7VdaMfkBCNRuzzBT4U5f3h1bvtQOSQUOm4BQl9S_9X-vG0sVImy96B8IW8q7SG0vUn8y2q0FKf2Zf7flFytNqsgz9thBCA7KgiijfajJDBxQsK4QmSTf3NJ4L5oKESuqld5IvRi7LKNXgxt10kLrgg3_1OZbMXlnyearOfse-LH3p6JRo-3eQVBiKVeppHq2WKbBlQT9bdttRCx9wBlAgUnVJfUjtd38MAyjrjY0MP6AJk6_Zg"
                  animate={{ 
                    rotateY: [0, 360],
                  }}
                  transition={{ 
                    duration: 12, repeat: Infinity, ease: "linear"
                  }}
                />
              </div>
              <motion.span 
                className="font-headline-lg text-[20px] md:text-[28px] lg:text-[36px] text-primary font-bold uppercase tracking-widest leading-tight"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{ 
                  textShadow: "0px 4px 12px rgba(115, 92, 0, 0.4)",
                }}
              >
                Samaleswari<br className="md:hidden" /> Tent House
              </motion.span>
            </motion.div>
          </div>
          <nav className="hidden md:flex gap-8 items-center">
            <a className="text-primary font-semibold border-b-2 border-primary py-1 hover:text-secondary transition-colors duration-300" href="#">Home</a>
            <a className="text-on-surface-variant hover:text-secondary transition-colors duration-300" href="#services">Services</a>
            <a className="text-on-surface-variant hover:text-secondary transition-colors duration-300" href="#gallery">Gallery</a>
            <a className="text-on-surface-variant hover:text-secondary transition-colors duration-300" href="#contact">Contact</a>
          </nav>
          <a href="#contact" className="bg-primary text-on-primary px-6 py-2 rounded-sm font-label-lg uppercase tracking-widest hover:bg-primary/90 active:scale-95 transition-all shadow-md">
            BOOK NOW
          </a>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            transition={{ duration: 0.3, type: "tween" }}
            className="fixed inset-0 z-[60] bg-surface flex flex-col pt-20 px-6 md:hidden"
          >
            <button 
              className="absolute top-6 right-6 text-on-surface-variant active:scale-90 transition-transform" 
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            <nav className="flex flex-col gap-8 items-center text-center mt-10">
              <a className="text-primary font-headline-sm text-2xl uppercase tracking-widest border-b border-primary/20 pb-2 w-full" href="#" onClick={() => setMobileMenuOpen(false)}>Home</a>
              <a className="text-on-surface font-headline-sm text-2xl uppercase tracking-widest border-b border-primary/20 pb-2 w-full" href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
              <a className="text-on-surface font-headline-sm text-2xl uppercase tracking-widest border-b border-primary/20 pb-2 w-full" href="#gallery" onClick={() => setMobileMenuOpen(false)}>Gallery</a>
              <a className="text-on-surface font-headline-sm text-2xl uppercase tracking-widest border-b border-primary/20 pb-2 w-full" href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="bg-primary text-on-primary px-8 py-3 rounded-sm font-label-lg uppercase tracking-widest active:scale-95 transition-transform mt-4 shadow-md w-full text-center">
                BOOK NOW
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
