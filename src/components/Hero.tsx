import { ChevronsDown } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <motion.div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB110bBgVcjrtpwi1j3NAx6CM-pqoxv5N3HnrQ4BXiYTHzQtsJFzXnL3kqfw_OJHbL7k4ybavMoJV83vXQLcazFQtIStye6rpK2flySNPmJbaNzq8eSD-XzhNCWKw5E6cACTfPvfqztfWocdM2bZ6VBMEknTh1_vSL1upoyOZTABbKwKgo-REk0mC_RoWF7OvvDBuliYdhKxaQLb8UmYwL84HPuDlT8h9cFJTUa67fPqZAJmc7CnEN21SqTgUrVhsvS2IoTtUCK9w')" }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      ></motion.div>
      <div className="absolute inset-0 hero-gradient"></div>
      <div className="relative z-10 text-center px-margin-mobile">
        <motion.h1 
          className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary-container mb-6 italic"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          Crafting Grand Celebrations
        </motion.h1>
        <motion.p 
          className="text-on-primary font-body-lg text-body-lg mb-10 max-w-2xl mx-auto opacity-90"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          Bespoke wedding experiences curated with meticulous craftsmanship and traditional heritage.
        </motion.p>
        <motion.div 
          className="flex flex-col md:flex-row gap-6 justify-center items-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          <a className="primary-btn relative inline-block px-10 py-4 bg-primary text-on-primary font-label-lg tracking-widest uppercase hover:bg-primary/90 transition-all gold-border-effect shadow-xl" href="#services">
            Explore Services
          </a>
        </motion.div>
      </div>
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <div className="animate-bounce">
          <ChevronsDown className="text-primary-container" size={36} />
        </div>
      </motion.div>
    </section>
  );
}
