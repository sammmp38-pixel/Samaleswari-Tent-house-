import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export function WhatsAppBooking() {
  return (
    <section className="py-section-mobile md:py-section-desktop px-margin-mobile md:px-margin-desktop bg-surface-container-highest relative overflow-hidden" id="booking">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="gold-frame p-8 md:p-16 bg-surface/80 backdrop-blur-sm"
        >
          <div className="w-16 h-16 bg-[#25D366]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <MessageCircle className="text-[#25D366]" size={32} />
          </div>
          
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-on-surface mb-4 italic">
            Ready to Plan Your Dream Event?
          </h2>
          
          <p className="font-body-lg text-on-surface-variant mb-8 max-w-2xl mx-auto">
            Get an instant quote and check our availability. Chat with our event specialists directly on WhatsApp for quick responses.
          </p>
          
          <a 
            href="https://wa.me/919938250657" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-label-lg uppercase tracking-widest hover:bg-[#20bd5a] hover:scale-105 active:scale-95 transition-all shadow-lg"
          >
            <MessageCircle size={24} />
            <span>Chat on WhatsApp</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
