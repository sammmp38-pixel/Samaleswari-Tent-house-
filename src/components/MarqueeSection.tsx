import { ArrowRight } from 'lucide-react';

export function MarqueeSection() {
  const carouselImages = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB6zVK2YnQb7wWNxD29dP4f1-R8RY-4DZmwE6b17z1GDKOaSP5yjiRTHqBe5L4diZXzD18YXjpmquEuFDq3V6dy-6W7YrO1_XFMiOLWGfW_Gr3AG07TxErjGrcrqvaBghsOODPaMxUz50q_Q6CeX-fKg-8Xw48I0vRdfF4f7d84LHSKLhuA-3rU2IJpglkW_TosBDGrO5lWV63oCq8gcsBgWLqU_AJ7WPjDNDU9gVoSZo3CXkLJuDCFJw7avVy4Lj5p7sSX89F24eQ",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAnTqmuwLLvd225UJifp618H2RwcMQBr8KhT94qV4qT03MPG4m724dmGQ2J32FhlK6fPOolFUDXCmjAfoiLt3y-yXUa1_1lfhHjZRryEnapA7WUr-CSb_8navFXKzcmhpVc-ro39LYsvk5p-9IryVyfJkfOm0s0yvYlYchjzsjfHVFr7Bt82rSMl5tTuCddlc__BXgOUA6NaqeQPNB79n_R8tuG_19gnRDklE3u7Kiu-RpXjdB1IFZccza9c8R9FGSXgYhjDzI2ows",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCS1Y_FzvIPJql9x09m2bT1VVXuwFGBj4Y8Oy-YmcuMR47sAtt3PTb0W7KFNTCjkQFimMi0feqcaXPm3vMaQgfx7pahtVKByPiYxVLNFuY7vAChDBNTYBpqEtwptwTndxYOazFGjz4Xy5VAUMb1R93qIRnnZ2wled8mHhyqSndYjhHot0ECIdMVSBQF1pPKYR0oA0HzJn3RFw3bLPnPYFUBbIxDU-2ItOx2-41FdeCp4ZX49LS4J94MEyjsZD76iqMwFMxMKXvyM3g",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCH7E7Qm5hfBl47kq94aIFj8PyJkvN956kQnJ2XH_jCTW5PH_lTm4fc7_f8R8xnWZLlxlOqBIGf8IfN_KyUKT8nmSZKUTSYYUQ06F2iFdHdz9dKa83N4Uim4wGRvhzxFE5pXfNhnzdFlBTopaWL25A6nKbJ6wCzp-Rau_5YmU99oQaeqvCb57JaXc179nM0lyQAsFp7rfId2EfhkaGTAL4LOwOPp4gtjkLLHBa7q4a7v5vI3g-MgRhXOshsOxzicNmi4A32tK-4m-g",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCy5OnQC8_XeRirMtb_dm7Ab43Tg-A6yqMqFUvAEULFabWCeQFdwygxAjYOCSXK4iJcDZ2GcyXLX3iyHIbbLn0Rs5_-Dv0t05zIbw9V66tyt0G2XqL6uRv3H4yqShBeq3zXDd5y9j9A9RTLvqIgKgefsi7qSs3YGL3g5xkE1M_1EYGUTGVe9sNygCBNsehD1OMys-eICjqpqtXIh5K2noxnfk2pBurmkgeLXjwgVDave9lmUt_MVJdoEt31l6hKJnMII3B0jV8LshM",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA1n53O6T-GWFRpdP2eabZSkIyWEUss0oAfQEyUM5U243ZGO4rpAfi-3H-qoYKmvI31hvrvXns8FY4EgS3yC0NVtprb79_7puoQcDbF0ehgT3uHOohTKxZS--tyiIwuEbAAXCi7p91E_N6HwhessM8x9BGRuHQ_yEmqwg1zEVwSveePSQitBHTTJkVOwGM8Y0PyMZRD6wmXIy68mICvkpWH-ZLPsu5s2buI2MBfKw1ckKcxOjY4O88iN_2H62vkvZpxzd0gATbvVgc"
  ];

  const clonedImages = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB0VRdE2RapFV8Uw6CAP49ZpMXHxStRvzM1DpVTmkgtaul1OaoJ1OkkZsFAzf3bdYm02mjiI1k4CrlDRTgkNGrCnmW-9SiTR3SwIQlK-zsPmX9QeaXNOu9ZA017-9hNN23n7PywW2217Ag0ypkDjdDQgdRNXUEllLEV79CLyWGeAdbR1Y389yhSXQJb75RRk9IlmxcZn3mbvdxeZOlBtAx9CWSUWB_OoYkvxdYF4kS-j7ld71ck0EoGLyae5YNelMtdiANLILDcVjU",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDEQ53ZmQcVMdV9y3wU1yWSgyloLPzSZH1uFhxONW2OhLW3R8JFVPBcqFOwnbIAl9fiBNqTX2F3zJg2z2pN-8hHMgnzfSVGXx9PBavBr7Fw8JKCq8Z4Vfx39deS-58x90ZXqUB_-KcCIfNYAsRkamJWHBXIRFbvnGPvUHfw5lhmbavQRW9tADRDxwjjyNgrrqfULKxk292rODPXMCcZ5wePvxbKqTx6kUmE56MZaK3AlPmjpL8Rz2V0EIHQulkionrph8QS6KKEAz8",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDs529y7g04O6qqlTuYn6IHrDgHEdO5dM-4xNDFOqTxlQlLtOzDo0wd_dxIoQ7oZ7C-a2A8vk1D98uYuR12KtYTIlQ5iHPKPP_Hbd9uBUURLtc23Q4r4A1LRQJh6WWZMDGK8madW3QQzyl_ZQGWQ_vi831cMBrwVxFmNdS0dkTMw13iXLHbSoyaoTirqAf2TThGfP80w3_2sVixylyiS_AjisM_erOyuUL1avljuDtVLGJiiP1VVLOm7rSWOWN-uy-dh6N1Zw46jX0",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAA21JvTUNeRoTZlzkrWpz8qqWx-MGPrqcN1ko0l5UqUAPcg7zFEu5m1PghC1OPwqQXoJzJFcs9P0yNp3MOMY0YzjdU94QYrAX4q7keqye4mQrnhoSFOcUytvXjhKMc8ZxC5CAT42IZZ2Qs6DjdP_dShI96QyMGabxxJCt62jUjiUhu6PbYxcCgxCSdpxKEDjhsFS8_vryE8lCGMrN0785wDfhHz1QcKSCQBK7odS1ScjztgB7bOLDl0beTFm_hWuTVGJ74CtV6_Ug",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB_EdubetKlaxFNWHR1WaWk4vrOFIsEPMkl9n5BQ-CTTeCxiJ4DdUR4vOZHpvUpB7rOD8Laomzc_-jzsusTAyxcoj0AP936xx_-L2xISXUSkc0qLFBSs2hXi1lnHXrp1_YjJopS3Qv5_2eijrp8QMt9ydj0ywHqSaxEFKAwhRtGfP-LPL-MTKcgCnPfKB0423eZ_degUxLGu-zdFTlZoEXHbH1nIA_V7ScuZCD-J8Ezygf0eZfg4-LS2Og9DZCREpvmLCl5e87gRbs",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA9p2gzJepWRiFCZ3wngaEExXtNrY5B2VXDhaO6FeaqtcR3ExHlctEH-r2ScIcALkQsFC6YYYHiIxsXnpZBK8AhiPyMKglJww74vAdaSoZEwI5tYr3fjBxjO2N3aZOQ9zxgenjKeAwdRji8CooHGFppXIzuGsMCSG_3ayc3zBIm3pQdryfVwzSVJOfDIYVT5Gws_tjpSnPW5bYZoUqis92BC616BNiVWU2XPcHBzbvxGl4Y5a2rOXNJanzEmaPcjjVTDnZ9pZa0gXs"
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img alt="Luxury tent" className="w-full h-full object-cover brightness-50" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWd4MtSPYSVyzzkz853peAWM6tc_MHk6bf5WbF-wOi3cSXwMW-XVZdN2qo133mjHgzQ5Pv-yhiDC-OHZ95HfnoZEW0fky9JIjPzeu1ubVP55f2mXrsVpO1mG7rkt07GVOtBXLslKQRD5_c-vGAsT3KBiag-EBdAQbkepep7abuIGuSTfQAE6kD2OrB5S9bufod8L4Np-u8PYI_cuXW1oZt3ZTQq3Z1_7_XuEkCoC1ldVCIX-ty6eRFld8QM8r7kSpnb9qQzVxIz4c"/>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface/90"></div>
        </div>
        <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto flex flex-col items-center">
          <h1 className="font-display-lg text-display-lg text-on-tertiary mb-6 drop-shadow-lg italic">
            Architectural Grandeur
          </h1>
          <p className="font-body-lg text-body-lg text-on-tertiary mb-10 max-w-2xl text-center leading-relaxed drop-shadow-md">
            Step into a world of bespoke luxury with our grand marquees and tent installations, where every drape and light is a testament to royal elegance.
          </p>
          <button className="bg-surface text-primary-container font-label-lg px-8 py-4 border border-primary-container hover:bg-primary-container hover:text-on-primary transition-all duration-300 uppercase tracking-widest">
            Explore Our Structures
          </button>
        </div>
      </section>

      {/* Gallery Carousel Section */}
      <section className="py-section-desktop w-full overflow-hidden bg-surface-container-lowest">
        <div className="px-margin-mobile md:px-margin-desktop max-w-[1200px] mx-auto mb-16 text-center">
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-on-surface mb-4 text-center italic">Curated Marquees &amp; Entrances</h2>
          <div className="w-24 h-px bg-primary-container mx-auto"></div>
        </div>
        <div className="w-full px-4 md:px-8 py-8 relative">
          <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-8 touch-pan-x hide-scrollbar items-center">
            {carouselImages.map((src, index) => (
              <div key={index} className="flex-none w-[80%] max-w-[300px] h-[450px] shrink-0 gold-frame group cursor-pointer snap-center">
                <div className="w-full h-full overflow-hidden relative">
                  <img alt={`Marquee ${index + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={src}/>
                  <div className="absolute inset-0 bg-secondary/0 group-hover:bg-[#800000]/20 transition-colors duration-500"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


    </>
  );
}
