import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What areas do you provide tent house services in?",
    answer: "We primarily serve Kumbhari, Barpali, and surrounding regions in Odisha. For grand events, we can accommodate requests in nearby cities as well."
  },
  {
    question: "How far in advance should we book your services?",
    answer: "For the peak wedding season (November to March), we recommend booking at least 2 to 3 months in advance to ensure availability of our premium mandap and marquee structures."
  },
  {
    question: "Do you offer customized mandap designs?",
    answer: "Yes, absolutely. Our design team works closely with you to tailor the mandap, floral decor, and lighting to match your exact theme and preferences."
  },
  {
    question: "Do your services include lighting and floral decorations?",
    answer: "Yes, we provide end-to-end event infrastructure. This includes luxury tents, premium seating, grand floral arrangements, crystal chandeliers, and complete ambient lighting."
  },
  {
    question: "What types of events do you cater to?",
    answer: "While we specialize in grand luxury weddings, receptions, and haldi ceremonies, we also cater to corporate events, large-scale religious functions, and private milestone celebrations."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-section-mobile md:py-section-desktop px-margin-mobile md:px-margin-desktop bg-surface" id="faq">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-4 block">Information</span>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-on-surface italic">Frequently Asked Questions</h2>
          <div className="w-16 h-px bg-primary-container mx-auto mt-6"></div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              className="border border-primary/20 bg-surface-container-lowest"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-headline-sm text-on-surface">{faq.question}</span>
                <ChevronDown 
                  className={`text-primary transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                  size={24} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 border-t border-primary/10">
                      <p className="font-body-md text-on-surface-variant leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
