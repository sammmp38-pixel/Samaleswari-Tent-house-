import { Home, MessageCircle, Image, Phone } from 'lucide-react';

export function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 w-full z-50 h-16 bg-surface dark:bg-inverse-surface shadow-[0_-4px_10px_rgba(47,49,40,0.05)] flex justify-around items-center px-4 pb-safe">
      <a className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full w-12 h-12 active:scale-90 duration-200" href="#" aria-label="Home">
        <Home size={24} />
      </a>
      <a className="flex flex-col items-center justify-center text-outline hover:bg-surface-container-high transition-colors active:scale-90 duration-200" href="https://wa.me/919938250657" target="_blank" rel="noreferrer" aria-label="Message">
        <MessageCircle size={24} />
      </a>
      <a className="flex flex-col items-center justify-center text-outline hover:bg-surface-container-high transition-colors active:scale-90 duration-200" href="#gallery" aria-label="Gallery">
        <Image size={24} />
      </a>
      <a className="flex flex-col items-center justify-center text-outline hover:bg-surface-container-high transition-colors active:scale-90 duration-200" href="tel:+919938250657" aria-label="Call">
        <Phone size={24} />
      </a>
    </nav>
  );
}
