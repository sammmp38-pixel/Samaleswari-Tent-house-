import { QrCode, Camera, PlayCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function Footer() {
  return (
    <footer className="bg-surface-container-highest dark:bg-inverse-surface border-t border-primary/10 w-full py-section-mobile px-margin-mobile overflow-hidden">
      <div className="flex flex-col gap-gutter max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter mb-12">
          <motion.div 
            className="col-span-1 md:col-span-2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary mb-6 block uppercase tracking-widest font-bold">SAMALESWARI TENT HOUSE</span>
            <p className="text-on-surface-variant font-body-md max-w-md">
              Creating majestic spaces for life's most precious celebrations. Excellence in wedding infrastructure and design since 2010.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h4 className="font-label-lg text-on-surface uppercase mb-6 tracking-widest">Quick Links</h4>
            <ul className="space-y-4 font-body-md text-on-surface-variant">
              <li><a className="hover:text-primary transition-all underline decoration-transparent hover:decoration-primary underline-offset-4" href="#services">Services</a></li>
              <li><a className="hover:text-primary transition-all underline decoration-transparent hover:decoration-primary underline-offset-4" href="#gallery">Gallery</a></li>
              <li><a className="hover:text-primary transition-all underline decoration-transparent hover:decoration-primary underline-offset-4" href="#">Our Heritage</a></li>
              <li><a className="hover:text-primary transition-all underline decoration-transparent hover:decoration-primary underline-offset-4" href="#contact">Contact Us</a></li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h4 className="font-label-lg text-on-surface uppercase mb-6 tracking-widest">Legal</h4>
            <ul className="space-y-4 font-body-md text-on-surface-variant">
              <li><a className="hover:text-primary transition-all underline decoration-transparent hover:decoration-primary underline-offset-4" href="#">Privacy Policy</a></li>
              <li><a className="hover:text-primary transition-all underline decoration-transparent hover:decoration-primary underline-offset-4" href="#">Terms of Service</a></li>
              <li><a className="hover:text-primary transition-all underline decoration-transparent hover:decoration-primary underline-offset-4" href="/admin">Owner Portal</a></li>
            </ul>
          </motion.div>
        </div>

        <motion.div 
          className="pt-12 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <p className="text-on-surface-variant font-body-md text-body-md text-center md:text-left">
            © 2024 Samaleswari Tent House. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <a className="text-primary hover:scale-110 transition-transform" href="#" aria-label="QR Code">
              <QrCode size={24} />
            </a>
            <a className="text-primary hover:scale-110 transition-transform" href="#" aria-label="Camera">
              <Camera size={24} />
            </a>
            <a className="text-primary hover:scale-110 transition-transform" href="#" aria-label="Play">
              <PlayCircle size={24} />
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
