import { ArrowRight } from 'lucide-react';

export function DiningSection() {
  const diningGallery = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBJi2GcUuBy02Rd_R8jeroVNSz9qOweOljEwpz9P-ika9NNSJZmuw_3cw-fKd8vQbUX6uU2_I0NY0N0ffEnZYB3JR4ydLQDwHzbb1lbjOBTdXpCj7dCCIQcxP3yEofK77Z_Ew-IdB_imXiSdMEl-5koF7-MN2XvUWigly9ojTc1mCrMdH4EjgMM-YU6aOSnnnZAGtWIE3WqgyE8eIEke_6TMW_-yhcNo7fNscgKSUezzqIDJUe8XkXy2A-ZvL2KQzsRKwhhi6-IDY4",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAzQD7USV5RKf2tq4bF4KTCTUDGwkVkRxIPQDhLXpu6DHbg6Sj6Vg0HMJV0FI3TYCy8f7RjOHNu36-DlBdP_wbZj9puMMNwL3iDJUw7zL4cmRgIAzCbN1Y8CAgl1sRGoIQSZaRucnOHVaeesGsszZEGYFlN8bc38AhWr6-HBvLWNo9u_UD9iZoNO2JWvA9iLtwDUtt5-WNeui9kpHD5vDZKbN-EVskA7rR8AKtgSUo8ead0MM8c3bq36s1e-SpUdMYYcbEIl24SR80",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDHkuwdqvLPEKpoaRrjb608ru9DSfaGy6aCIHcPO9GRI6O3QlrG7BptzTF-5CO8noKtr6BmFp1t65cveCOMI66UYISBTbsF3EizyuBfTBCwoG1oRp1tlECWjdm6L4BiEXswC57VHZK1TPMUjJuSrchHp9jsUQX-j-bmJCnDNxow12bye4iZDgCXRrfmTfIt2NC3560o_9QCAvrNTjeCJ0tB4eDeBxYPelxd54XLkB01vP2tmu5p_Sm9t3vAa9xbi_c7C2q_-znwguU",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC_FOWWSuzcV-3K9n8DMi-iyf8YX2aXDL5USj66n3En8DGu6fzg176i1zT8zyXxQ8TdWyuCl7scaujiNyFguJLs_98VLQGuvhcQzTy1ZgZHu4cjmkYIR88Vp_KbCurrev_pyMtvKwkq-rGqXHh9_7QtyzaYhDLLznRmQDJKKZfX58QlsUaVFnJ3fQ76XPPhCXvUvSxitvVBlBVVsC3NkxKXwKd4Xl-BCp5wdJiLbyltv5zDNoNTRQL_QN0PLjUpp-WhIa9LDruYiyQ",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDyVWig1TbtCayTyvsWH-JE9F7k_ZZjMnudOISfE-UNxkpmV-Cjq6z4l0H5trD1xKoYGSy2JvUQXCX1FyxYEoMv9_RycDHbkk49llomVD5MqXoARub3PfE0GgT147LWn6dUhLPVi2CCs-MBSAwXF8VOrQ6LWO29-12klZd5QHGVDLZmfXGlfMZ3hYFAIxqWX-CfLJwDucnvDKVOkhZpY8__GaVdyOSYebahPpyypr8YWcmOZdieH9rT9xpAhesQOQnsXxgLU-SFBtM",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDV-oQsBPs8yeT2mczdazsEgNoqLYj2F_WrH-xYWD87aoeUP9et2Y9f9RYTTlvYlszZ8XfstTGWza1iXHg6_cqwo5VwIUPdJAsP9GQvs4H8rmSarQ8sTLA5hNgf9uETi7ilPl7QHbEeXX5SZvBZz5wjxdKAbLh6fclfcGlBzHEbN8kLXQccow84B_Jq_GIc7hJLAdPIZdzjIp8VYKmRBzacH1u5oMdVjqow_G026dLDeZbzQceF9ZrPYoqLbkHOosqy0BOgHmncz40"
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <img 
            className="w-full h-full object-cover object-center" 
            alt="A grand, opulent dining hall set for a royal wedding." 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAceephT-LWn31w9wQKQ4Wo0sppShdHtE_c4JXXFciB80qYih4hf9oTqnT5K_HvUtuiX30X3fZUcQt5tHpDIA6Yj8JUOfJVXGQZq7fWV4Cv9GG0i93giwEchVPA3EO56Q7DXd2SmurqunhJWN5jlw7vOdco49phCKjd3aBr4Q-o6cF7rvFB2N83MmcTf6bqlnKeJ8sepGTDOJCiv_8x3YlN10Yq81QdDtc1-7iEmsB_ithDju2ilTcWaeerg4Djb2Y2U76lHvoTzng"
          />
        </div>
        <div className="relative z-20 text-center px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto flex flex-col items-center">
          <h1 className="font-display-lg-mobile md:font-display-lg text-white mb-6 drop-shadow-lg italic">
            Exquisite Dining Artistry
          </h1>
          <p className="font-body-lg text-body-lg text-white/90 mb-10 max-w-2xl drop-shadow-md">
            Curating unforgettable culinary atmospheres where every detail, from the polished gold utensils to the grand floral centerpieces, defines royal hospitality.
          </p>
          <button className="bg-[#800000] text-[#FFFFF0] font-label-lg px-8 py-4 hover:bg-primary-container hover:text-[#800000] transition-colors duration-300 tracking-widest uppercase">
            Inquire for Your Event
          </button>
        </div>
      </section>

      {/* Main Gallery Section */}
      <section className="py-section-desktop overflow-hidden bg-surface">
        <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto mb-16 text-center">
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-primary mb-4 italic">The Art of the Table</h2>
          <div className="h-px w-24 bg-primary-container mx-auto mb-6"></div>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Explore our curated collection of luxury catering setups, royal crockery, and elegant table linens.
          </p>
        </div>
        <div className="w-full px-4 md:px-8">
          <div className="flex gap-8 overflow-x-auto snap-x snap-mandatory pb-8 touch-pan-x hide-scrollbar">
            {diningGallery.map((src, index) => (
              <div key={index} className="flex-none w-[80%] max-w-[400px] md:w-[45%] md:max-w-[500px] lg:w-[30%] lg:max-w-[600px] snap-center">
                <div className="bg-surface-container-lowest border border-primary-container shadow-[0_20px_40px_-15px_rgba(128,0,0,0.04)] h-[500px] overflow-hidden group">
                  <div className="h-full p-3 animate-on-scroll">
                    <img 
                      alt={`Dining decor ${index + 1}`} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      src={src}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-section-desktop bg-surface-container-low relative">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute -inset-4 border border-primary-container/30 z-0 hidden md:block"></div>
              <div className="relative z-10 bg-surface-container-lowest p-3 border border-primary-container shadow-[0_20px_50px_-20px_rgba(128,0,0,0.08)]">
                <img 
                  className="w-full h-[600px] object-cover animate-on-scroll" 
                  alt="Opulent table setting" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNmn0ly1_vd9csg7QlrfsszRKkPB8HJ9nIgjgyKU4aciMlXL-JoVwRjmNDZTRTcN1_SVC9aOJ_byQF8b_DmzEeCd4DB_SJBHdRC7qGQwRnnwK8PhF9DXUfDRrmbdNYT2N5KOrpJoq2bgwqrl2V5Vv5_ilh0E84x4f0NcArlRsAH7CeBsDxsHjs0x-wmBjZSvH6ikpi4MWH25PL-jbQqMQjPeCxNphP8RaPxGxY_TLiHQKdTEJRmdHmX8IIryI8Fq4P6yca4VWEYIc"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 flex flex-col justify-center">
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-primary mb-6 italic">Royal Hospitality</h2>
              <div className="h-px w-16 bg-[#800000] mb-8"></div>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed mb-10">
                We believe that the dining experience is a symphony of aesthetics. Our setups feature premium royal crockery, polished gold and silver utensils, and bespoke linens tailored to your theme. Every element is meticulously placed to create a setting that is not just a meal, but an event in itself—a testament to timeless elegance and refined taste.
              </p>
              <div>
                <a className="inline-flex items-center text-[#800000] font-label-lg group" href="#">
                  <span className="border-b border-transparent group-hover:border-[#800000] transition-colors pb-1 uppercase tracking-widest">Discover Our Collections</span>
                  <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
