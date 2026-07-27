import { Quote } from 'lucide-react';

export function HaldiSection() {
  const haldiGallery = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC6fMrdcqbDxiF5Z4l9W_vUbtFyuRqRPcZYw1bCvhwkH8AVRUljBPjTGCYI75-79BoaGVlQqjUMBQ61X2UZRR08zsdN_hOYOGmawiRRMyS8nq7qVhJthkC3_F3bUHBjw4Vmf1zaZy6PvszG-QdYjjBoIRUv-mNgw-1LuLuNXq33q8aH4fEXRZFSxJtbIrcFzAnN5AL7RDYZqmlbas6BvaxdvJx6GyJm4s-AglVJDIusagsR5vFsmiX58LcKIwHzOYM3T7bt0mHLL2c",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBjCFITNMAftvwcZpxQBOL9XP-jvfHRoqKpNCQ59yB9tTIj2_gYnu7AJ5qWJ3cEN4nbpqY3OMPjau-TjRP4lPdSQ_fGfmpD2a-URYgB2fxhPe0-YLwHcNt5fnUJ-J9nAeOo-EdjEGbyewDU3r8i0xSFzHaZHtKuRZb9j9I0namUmmQi-8K1spt_tBQGWeRmzkeZN5KC-yELlRbiK_XNlQfmskqsBUhlxpf3bEGhjkFgKIieVQIGOaNZuAlEVNfFAMlXQXtEcxwzUD4",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAZ_sy6P_U-B9r11XzdB0gzKhjuFux8lK9RLjTwSdsJ0AqRYMCXV1zGRZvwJVDJ6Xek7fBZhSGhZ6GzINv-fmZtCLXidfpkJWHoGDCkDTrqO_kIM1Bd7HPk_GtHUWmNOqxlXjBlDNSPlhYtoxG8rN8QSBD_id50GSGfhMbUvegimMxRdcTSp0pZhB30e1SJQEeyEJ-7udG_6wRAb35sCa1ouMBBAnIPM7PxtZ7edfXeHfxFJ6nqWDL4q16dzZylfTqBtE8Tx33274k",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC17IFPLpmlM1h4pPo7qzRno9P5xvFRFoLr_C8cOkGWntSKXCFUgPIKH-LocR6Oh1TOWBPoxg2xpDEEvyFsaf0wH8Cmu4diZFURI2Gfi6f-MCivwFKo2m9vjK6Xxk8wOCPHlxJkfW10AW_kbq67R1xE3KJg-tunzqn4SqEiD84QYCEri5e1MDSJ08KpT9IPhIyrrYDJ4vqsis5wxj2BVI_8tr4T90rPR9KUSd9jkaVmAtUs-bcbC5UTjjMR81QHMzisHjtVYl7SFUg",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDlArwVNYajqdOz1NJwp0gL6hXgqiq6kRqMSzDE5Vr7jBbjqnkxfSW9IlYd5uLJrjRgFLQ28wWlLJ05NTnIf9pnIiG60S4XLy12ggJ527qur_j1J1Lz73tuTgnRYnxzsrZaqqpfZEhkTR7wTdl33TXhppqtaHrABJzfMzpGIw6XFPRNj0-wUlX-Mf7OZAenNj3MjuulaXIetmNUyvQD2o2r_mr4iCvIH3oSgA2fD3Nlc_aVunIRz40cBf2twWD5vwVJng9xUzhqH4s"
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="Haldi ceremony setting" className="w-full h-full object-cover brightness-75" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD836hwlfMKkmElsYw-hCAuqNhzL5Z5DAAVqJRaMTuBACzJALzmzkx4VGveREFDWRqnm1XS-d1NIVcM97jcNFjGO7FCfg5NIvAikCG-RofZfVKn80RuF_jMgjRuDOZgAuxPHIUFUGIXFbCH7PhS1iMgndX0l6R_WMokvF_nFQqSi8Kzewqv5TTn1cjZnsgUHFGoM94L79FxWuEQUxFatw9h75g_LEXM_Vo_ZQQPlpWaHQYiid-9dPlNsuvlo7TH9y_3ma1B_0Jpz_A"/>
        </div>
        <div className="relative z-10 text-center text-white px-margin-mobile">
          <h1 className="font-display-lg-mobile md:font-display-lg text-on-primary drop-shadow-md mb-4 italic">Haldi Traditions</h1>
          <p className="font-body-lg text-body-lg max-w-2xl mx-auto opacity-90 text-on-primary">
            Honoring centuries of cultural heritage with a modern, artistic touch.
          </p>
        </div>
      </section>

      {/* Haldi Ceremony Gallery Section */}
      <section className="py-section-desktop bg-surface-container-lowest relative">
        <div className="max-w-7xl mx-auto px-4 md:px-margin-desktop text-center mb-16">
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-primary mb-6 italic">The Vibrant Haldi Experience</h2>
          <div className="w-24 h-1 bg-primary-container mx-auto mb-8"></div>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto">
            The Haldi ceremony is a celebration of joy, purification, and new beginnings. Our bespoke decor captures the essence of this festive yellow and gold tradition, utilizing hand-strung marigolds, golden brass vessels, and intricate floral arrangements that frame every moment in royal luxury.
          </p>
        </div>

        <div className="w-full px-4 md:px-8 py-8 relative">
          <div className="absolute top-0 left-0 w-full h-px bg-primary-container/30"></div>
          <div className="absolute bottom-0 left-0 w-full h-px bg-primary-container/30"></div>
          <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory py-12 touch-pan-x hide-scrollbar items-center">
            {haldiGallery.map((src, index) => (
              <div key={index} className={`flex-none w-[80%] max-w-[280px] md:max-w-[300px] snap-center ${index % 2 !== 0 ? 'translate-y-4 md:translate-y-8' : ''}`}>
                <div className="p-3 bg-surface border border-primary-container shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <img alt={`Haldi Decor ${index + 1}`} className="w-full h-[400px] md:h-[450px] object-cover" src={src}/>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute -bottom-12 right-0 w-64 h-64 floral-divider -z-10"></div>
      </section>

      {/* Informational Section */}
      <section className="py-section-desktop px-4 md:px-margin-desktop max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-7 bg-surface-container-low p-margin-mobile md:p-12 flex flex-col justify-center border border-primary-container/20">
            <span className="font-label-lg text-secondary uppercase tracking-[0.2em] mb-4">Curated Artistry</span>
            <h3 className="font-headline-lg-mobile md:font-headline-lg text-on-surface mb-6 italic">Floral Sculptures &amp; Golden Hues</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-8 leading-relaxed">
              Every Haldi stage is a canvas. We utilize fresh, sun-soaked marigolds as our primary medium, creating architectural floral arches and intricate backdrops that symbolize auspicious beginnings. Our design philosophy pairs these vibrant tones with the understated elegance of ivory linens and warm wood textures.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary text-on-primary px-8 py-3 font-label-lg hover:bg-primary/90 transition-all uppercase tracking-widest">Explore Collection</button>
              <button className="border border-primary-container text-primary px-8 py-3 font-label-lg hover:bg-primary-container/10 transition-all uppercase tracking-widest">Download Brochure</button>
            </div>
          </div>
          <div className="md:col-span-5 h-[400px] md:h-auto border-8 border-surface shadow-xl relative overflow-hidden group">
            <div className="w-full h-full animate-on-scroll">
              <img alt="Floral sculptures" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEIhUsksKzUsl8vskKXnu8X_SQf_hLJ_LQsCKIzaFIoc42cqcCXD4kx5_UTsB9GQ0ldNP-8SEjQUyk7kSl5FpykwfL9eJ8qw3KgQb7FAMNEENfKmVtxKRbiewADDZrWeHuC5nlEMD_RpSPdX_2iAZMBu2Qp1Ivqn3u4pu1OIck-V3kUkjMm2R-ZZUk-nUWCjDoGiYlNNv-AUZBNozFCiyUx3GSAtwfLC6zENUq51Arcjt_Y01xHQXRASAKMJj-PDUIkXtwa05_lSo"/>
            </div>
            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="bg-secondary-fixed text-on-secondary-fixed py-section-desktop">
        <div className="max-w-4xl mx-auto px-margin-mobile text-center">
          <Quote className="text-secondary mx-auto mb-6" size={48} />
          <p className="font-headline-lg-mobile md:font-headline-lg italic mb-8">
            "The Haldi setup exceeded our wildest dreams. Samaleswari Tent House (STK) didn't just decorate a space; they created an atmosphere of pure magic and tradition that our family will never forget."
          </p>
          <div className="font-label-lg uppercase tracking-widest text-on-secondary-fixed-variant">— Priya &amp; Anirudh, 2024</div>
        </div>
      </section>
    </>
  );
}
