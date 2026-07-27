import { CheckCircle } from 'lucide-react';

export function SignatureServices() {
  return (
    <div className="bg-surface text-on-surface">
      <header className="pt-section-desktop pb-24 px-margin-mobile md:px-margin-desktop text-center max-w-4xl mx-auto">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6 italic">
          Our Signature Services
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          Discover our curated selection of bespoke design services, meticulously crafted to transform your vision into an unforgettable reality.
        </p>
        <div className="mt-8 flex justify-center text-primary-container">
          <svg fill="none" height="20" viewBox="0 0 100 20" width="100" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 2C52.2 7.8 57.8 12 65 12H100M50 2C47.8 7.8 42.2 12 35 12H0M50 2C50 2 50 18 50 18M50 18L45 13M50 18L55 13" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5"></path>
          </svg>
        </div>
      </header>

      <section className="px-margin-mobile md:px-margin-desktop pb-section-desktop max-w-7xl mx-auto">
        {/* Luxury Tents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-section-desktop">
          <div className="lg:col-span-7 order-2 lg:order-1 relative">
            <div className="p-3 bg-surface-container-lowest border border-primary-container shadow-[0_20px_40px_-15px_rgba(128,0,0,0.04)]">
              <img alt="Luxury Tents" className="w-full h-auto aspect-[1.49] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7omZgj-N7EzPBKd_GiFZsvdYpTc1prvmlOYiz_JwhXR03eahGiQsljs2Sg46UjnwtvqkeeBeTWdij7Nw7mU_kc5XO1pKwARS41mFv1UufMXagsewjuGhbBpP4lA4-jNb9jgh0vqzl6peCBD5b4oE6oneFkykte1Ng8VQTv9Um73m5HkODaqaOnjdFQLssWIdf7QygqWJwQLp7_cmZsmdKXuvQqlrK5Bp8QDmRGz22lFYy-9m10zwcqnXc3o9HkvDbwbrlvbrHqus" />
            </div>
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2 lg:pl-12">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-6 italic">Luxury Tents &amp; Marquees</h2>
            <ul className="space-y-4 mb-8 font-body-md text-body-md text-on-surface-variant">
              <li className="flex items-start">
                <CheckCircle className="text-primary-container mr-3 mt-1 shrink-0" size={20} />
                <span>Waterproof &amp; climate-controlled structures</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="text-primary-container mr-3 mt-1 shrink-0" size={20} />
                <span>Premium silk draping and linings</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="text-primary-container mr-3 mt-1 shrink-0" size={20} />
                <span>Grand crystal chandelier installations</span>
              </li>
            </ul>
            <button className="text-secondary font-label-lg text-label-lg px-0 py-2 uppercase tracking-widest border-b border-transparent hover:border-secondary transition-all duration-300">Get a Quote</button>
          </div>
        </div>

        {/* Floral Decor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-section-desktop">
          <div className="lg:col-span-5 lg:pr-12">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-6 italic">Floral Artistry</h2>
            <ul className="space-y-4 mb-8 font-body-md text-body-md text-on-surface-variant">
              <li className="flex items-start">
                <CheckCircle className="text-primary-container mr-3 mt-1 shrink-0" size={20} />
                <span>Bespoke mandap and altar designs</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="text-primary-container mr-3 mt-1 shrink-0" size={20} />
                <span>Grand stage setups with fresh blooms</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="text-primary-container mr-3 mt-1 shrink-0" size={20} />
                <span>Aisle runners and entrance arches</span>
              </li>
            </ul>
            <button className="text-secondary font-label-lg text-label-lg px-0 py-2 uppercase tracking-widest border-b border-transparent hover:border-secondary transition-all duration-300">Get a Quote</button>
          </div>
          <div className="lg:col-span-7 relative">
            <div className="p-3 bg-surface-container-lowest border border-primary-container shadow-[0_20px_40px_-15px_rgba(128,0,0,0.04)]">
              <img alt="Floral Artistry" className="w-full h-auto aspect-[1.49] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW-MMq8JKIKvyN3VXkIoYM64npe00mMzU23nTINYskOFsVJg1eskamxLIQJX-9kL2xjM1xOj8GVwhSd3d3GIQYF9VeihbEG0XAN96CbcD_InV5HfdbDDPkTXX11lQeYFE-CVZ_dViseCdFBaGzePSt0rYDp0e9RzhJvZHbP8pZ2CMLlusRJZ7qV97a3bnHRoKm11cKd9sgpwg6v06tnXowzdCLvvCDv67c721DmfloE3Orn9gnjjecKjNQewWjse2PQQtnVepOTGk" />
            </div>
          </div>
        </div>

        {/* Traditional Setups */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-section-desktop">
          <div className="lg:col-span-7 order-2 lg:order-1 relative">
            <div className="p-3 bg-surface-container-lowest border border-primary-container shadow-[0_20px_40px_-15px_rgba(128,0,0,0.04)]">
              <img alt="Traditional Setups" className="w-full h-auto aspect-[1.49] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYJlbFI1MjCG8DnRsMGMASgX_pGqMuxYijShIkSi0p9tBFWIWFsgNrXAdao0d4TllSjapeVVVvkTcvoLYfuYeLHeOaA6d9xGHBiG2aVhpjXJrRuhFw-xJbFWKdoD_GWn29sNA1L75ZnUG-CQsipjQzmPF6S6CkIEO0OsGXgEQm9awBnZJGZMAKcZHKWyCqsl5YqalfBjGhii1mcBkmLBiMNheuJOhCcUhnpuQ5P5WpsWg-KV8nOU7TqlbBBzKO1fk4aqqhpjE6oHc" />
            </div>
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2 lg:pl-12">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-6 italic">Traditional Ceremonies</h2>
            <ul className="space-y-4 mb-8 font-body-md text-body-md text-on-surface-variant">
              <li className="flex items-start">
                <CheckCircle className="text-primary-container mr-3 mt-1 shrink-0" size={20} />
                <span>Vibrant Haldi &amp; Mehendi styling</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="text-primary-container mr-3 mt-1 shrink-0" size={20} />
                <span>Traditional low seating and cushions</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="text-primary-container mr-3 mt-1 shrink-0" size={20} />
                <span>Festive prop and backdrop curation</span>
              </li>
            </ul>
            <button className="text-secondary font-label-lg text-label-lg px-0 py-2 uppercase tracking-widest border-b border-transparent hover:border-secondary transition-all duration-300">Get a Quote</button>
          </div>
        </div>

        {/* Catering & Furniture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 lg:pr-12">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-6 italic">Royal Dining</h2>
            <ul className="space-y-4 mb-8 font-body-md text-body-md text-on-surface-variant">
              <li className="flex items-start">
                <CheckCircle className="text-primary-container mr-3 mt-1 shrink-0" size={20} />
                <span>Premium royal crockery and glassware</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="text-primary-container mr-3 mt-1 shrink-0" size={20} />
                <span>Polished gold and silver utensils</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="text-primary-container mr-3 mt-1 shrink-0" size={20} />
                <span>Elegant tablescapes and fine linens</span>
              </li>
            </ul>
            <button className="text-secondary font-label-lg text-label-lg px-0 py-2 uppercase tracking-widest border-b border-transparent hover:border-secondary transition-all duration-300">Get a Quote</button>
          </div>
          <div className="lg:col-span-7 relative">
            <div className="p-3 bg-surface-container-lowest border border-primary-container shadow-[0_20px_40px_-15px_rgba(128,0,0,0.04)]">
              <img alt="Royal Dining Setup" className="w-full h-auto aspect-[1.49] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkhSKxfLUlL2Q5CN4SH7QiJQMj9pKHcYFSfKxBCxbwnN9vjiq5GNqfBPCujMV8YuGmML8r4yqbIa0T9O7t1TgkN1vESSOUw6Q1MwYnAEYYKeLvGDrDKKoP6c6NyyKyazr2WFpphsFiil5Z8Qk6j34BbEYYOjjMNoVXUB0KjSSsVgk-_AKNsM6q4c8u7LHWsNVlM__9SAj2xBZJiT3DrJq5Xv-ijPDUK7_08gv0epcx5qDiQG8ybIGSREaHSsN6UvHZpdwjMGBEc6E" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
