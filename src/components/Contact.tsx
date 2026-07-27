import React, { useState } from 'react';
import { MapPin, Phone, Mail, Loader2, CheckCircle } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { motion } from 'motion/react';

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      await addDoc(collection(db, 'inquiries'), {
        name: formData.get('name'),
        date: formData.get('date'),
        guests: formData.get('guests'),
        location: formData.get('location'),
        status: 'pending',
        createdAt: serverTimestamp()
      });
      setSuccess(true);
      form.reset();
    } catch (err) {
      console.error('Error submitting form:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-section-mobile md:py-section-desktop px-margin-mobile md:px-margin-desktop bg-surface-container overflow-hidden" id="contact">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-6 italic">Begin Your Journey</h2>
          <p className="text-on-surface-variant text-body-lg font-body-lg mb-8">
            Let us help you design an event that becomes a timeless memory. Share your vision with our consultants today.
          </p>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <MapPin className="text-primary" size={24} />
              <span className="font-body-md text-on-surface">Kumbhari, Barpali ,Odisha 768029</span>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-primary" size={24} />
              <span className="font-body-md text-on-surface">099382 50657</span>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="text-primary" size={24} />
              <span className="font-body-md text-on-surface">stk@samaleswaritent.com</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="bg-surface p-8 md:p-12 border border-primary/10 shadow-sm relative"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          {success ? (
            <motion.div 
              className="text-center py-12"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
            >
              <CheckCircle className="mx-auto text-primary mb-4" size={48} />
              <h3 className="font-headline-sm text-primary mb-2">Inquiry Received</h3>
              <p className="text-on-surface-variant font-body-md">We will be in touch with you shortly.</p>
              <button 
                onClick={() => setSuccess(false)}
                className="mt-8 border border-primary text-primary px-6 py-2 uppercase tracking-widest font-label-md hover:bg-primary/5 transition-colors"
              >
                Send Another
              </button>
            </motion.div>
          ) : (
            <form className="space-y-8" onSubmit={handleSubmit}>
              {error && <p className="text-error text-sm">{error}</p>}
              <div className="relative">
                <input required name="name" className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-primary/30 focus:ring-0 focus:border-primary py-3 px-0 font-label-lg text-on-surface placeholder-outline/50 transition-all outline-none" id="name" placeholder="YOUR FULL NAME" type="text" />
              </div>
              
              <div className="grid grid-cols-2 gap-gutter">
                <div className="relative">
                  <input required name="date" className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-primary/30 focus:ring-0 focus:border-primary py-3 px-0 font-label-lg text-on-surface placeholder-outline/50 transition-all outline-none" id="date" type="date" />
                </div>
                <div className="relative">
                  <input required name="guests" className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-primary/30 focus:ring-0 focus:border-primary py-3 px-0 font-label-lg text-on-surface placeholder-outline/50 transition-all outline-none" id="guests" placeholder="GUEST COUNT" type="number" />
                </div>
              </div>
              
              <div className="relative">
                <input required name="location" className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-primary/30 focus:ring-0 focus:border-primary py-3 px-0 font-label-lg text-on-surface placeholder-outline/50 transition-all outline-none" id="location" placeholder="EVENT LOCATION" type="text" />
              </div>
              
              <button disabled={loading} className="w-full bg-primary text-on-primary py-4 font-label-lg tracking-[0.2em] uppercase hover:bg-primary/90 transition-all gold-border-effect mt-4 disabled:opacity-50 flex justify-center items-center gap-2" type="submit">
                {loading && <Loader2 className="animate-spin" size={20} />}
                Request a Quote
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
