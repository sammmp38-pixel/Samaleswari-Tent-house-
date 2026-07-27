import { MessageCircle } from 'lucide-react';

export function FloatingWhatsApp() {
  return (
    <a 
      className="hidden md:flex fixed bottom-8 right-8 z-[60] bg-[#25D366] text-white w-16 h-16 rounded-full items-center justify-center shadow-xl hover:scale-110 transition-transform active:scale-90 group" 
      href="https://wa.me/919938250657" 
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={32} />
      <span className="absolute right-20 bg-white text-on-background px-4 py-2 rounded-lg text-sm font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat with us
      </span>
    </a>
  );
}
