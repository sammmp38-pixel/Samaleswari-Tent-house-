import { Sparkles } from 'lucide-react';

export function About() {
  return (
    <section className="py-section-mobile md:py-section-desktop px-margin-mobile bg-surface overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="bg-surface-container-low p-8 md:p-16 border border-primary/20 relative gold-border-effect animate-on-scroll">
          <div className="absolute top-4 right-4 opacity-10">
            <Sparkles className="text-primary" size={60} strokeWidth={1} />
          </div>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-8 text-center italic animate-on-scroll">
            Our Heritage
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant text-center leading-relaxed animate-on-scroll">
            A legacy of crafting grand wedding mandaps, royal pandals, and opulent themes since 2010. We specialize in transforming open spaces into palatial environments that mirror the grandeur of India's royal past while embracing modern luxury.
          </p>
        </div>
      </div>
    </section>
  );
}
