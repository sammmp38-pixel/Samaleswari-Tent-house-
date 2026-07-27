export function MandapSection() {
  const mandapGallery = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD2giVBYk6sF1pCOi9KnxnnFtvDfsznsyw4bhhMah-biQpHLvoCauu73ddGYAOgJJK1BLQKjksOedspG3vTb_uo69ofZUl-yda37Jl68pw2Fc1A9Gjzdi12AdOJkS7rd1AYiNMXaLJg-YSfpGx5O0juUJQnrCU5MHFByjSjPvifUvD4j2XIx4DRlr6WDAxbdovpofwcaGS-kgc13VBrZYP1oKx8Grh15O_YEJodagcyUPHMstCVKjKS3isk1hIKwLdS66dXlkrfLVI",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBCmHdCtYwT0wD-F9bI-am59H-nFyxuBFaWtgaPE71PWs7mGByHuZaZM0tIxWUqpImM6XC4mcuqLBsJlYmiiS-nqIDpKNDWKSC_8OKd-2UmEhePJsbMx3GsRIVxxl60wYW4w0kb6tufNpdvC7aAaeUAkqA4vHq3ZaGs8rD0Rxq028vir539YzGr8GcVUDrqVeXx16yte8jt9o7Ul7APQsKNDLmepE5D94nUM8ad3vOU4fD7x6kL1ATsHAeHATOpcKdSTUH6x9UqDoo",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuChl9GRcdbj1vAhXD9mhZyUxskvHn5Cu09uQgxXK_VOoNtpGIQEohR0pNKDLjxN0cYlBixxToBNLFZkrHDqqoj7r19IJhsag_U2NiUEoML2bzqQbeLX7yR0S2yzpn34meD__nA6p1uiK21Kw62No4N2idYSVbyy_BPSIpCr-pxnHNVkW1otMJCHKlsjcbbeRO5Mx885XVDVSvOFOXAtRDwSFG8pRerx2jEWUBSoE4ZRpmJWR_rBTZWcO95hFJ3C6_4bYHtZ2Dlkaeo",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDnTLKqyx_WkUGeUodwjWnlTMDZUdkF_AXE59b-WyPnzs1poV2-NhkakIAWU8a3fGiML5_xsz2IBpMbNypGlForSiK-vB8Zy8QAjazyzS0bI3Fnz1zaI5GInsyYpLfdsDeepOhx_xJO27QVtlxC5snP0zGVW1-H5yooQuQu_iCIFk1Cbq8vsMnhrxP4SL2dVTSKL8Pj4R_FNYRVLY-Ec3gxpp9BhnwQC6T9_EJnh3Vv4SN-24BTyW_r7TswWxMv4wngwIntBbv_zAw",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDKTiFb8pZED4C2IBg-yDQM_B_DaDfW801fAK5vSH5kRKhMrqrrj3k4aA19EkfYxXmgv9VO1btEO7cQ7eYJUw9-fiqMoxHSYPpvPIe8Lq0eiDt5CK3YDa0Cy8QoAaMwDEeOnGBgF_HWcfmdF1WljKI6PUfdIH1TkpXvwupwMzs_yIt0sGyvRZZZ6DA1-omenOZKe4_-q5BB9BPjlnRPfgOi3D2C6rC58_XlRKgZFMRiaS2dmJjdOTaGZg83iqA9imhnQGjs6We9Ask",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBS3ZHAXLgOPjI8KW7rBvolDOndGQVpCU362Wow3WAxl9nuqnYACBDJk58N2pxy1yA8VjgiGyQth-e7ms1QaMYoYx6FX7Qepj_u_IhiZqPDX4k8VLcTXJXUi5O-5NdNmcdRUHdgP1qyHHjkH9P0PagcgYwrDINTjaUBMOLCmjZS0emyQvvnTPi48QpeQNmTYlXFLRoKbN7e5fDBxMBTpcbai_uNfyPy4Z7G-HGYSIKO1vtB92stBpQsmgwz_5GTeLLEnRmPWxe7jFQ"
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida/AP1WRLtbel0I40GhpUrrYl6ytUGxV9hS-Fq576HHTmh0LLvapuyaaodvfDYDJKmzC-uoi6GsznqVp8bTaSGkanFapj1VDnjuOt_WxWR7XWGAPrXnE5alJqeTomH7aYsSx33fLwpV8uCbGqSvLMT1fNgUIQId30RSWc7g2N4FB_X_EqEpO7BODkSVtkjE1PZPzVsLYhPQK-l3_i_8dD05OyYmlp_5kBE3NU1VE_olRck76UB7TbPTzV__swCN4Ls')" }}
          ></div>
          <div className="absolute inset-0 bg-surface/40 backdrop-blur-[2px]"></div>
        </div>
        <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto flex flex-col items-center gap-6">
          <h1 className="font-display-lg-mobile md:font-display-lg text-primary-container drop-shadow-lg leading-tight italic">
            Luxury Mandap Collections
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface bg-surface/80 p-4 rounded-sm inline-block border border-primary-container max-w-2xl">
            Discover the pinnacle of wedding artistry with our bespoke grand mandaps. Crafted with heritage and contemporary elegance.
          </p>
        </div>
      </section>

      {/* Descriptive Section */}
      <section className="py-section-desktop px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
          <div className="space-y-6">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-primary italic">The Art of the Mandap</h2>
            <div className="w-24 h-1 bg-primary-container"></div>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              A mandap is more than a structure; it is the sacred altar where vows are exchanged and new journeys begin. Our designs fuse traditional royal heritage with modern editorial aesthetics. We utilize luxurious fabrics, intricate floral arrangements, and structural grandeur to create breathtaking focal points for your ceremony.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Every element is curated to evoke emotion, utilizing a tactile minimalism approach that highlights the premium quality of every petal and drape. Experience the high-contrast luxury that defines a Samaleswari Tent House (STK) wedding.
            </p>
            <button className="mt-8 border border-primary-container text-secondary px-8 py-4 font-label-lg rounded-sm hover:bg-surface-variant transition-colors duration-300 uppercase tracking-widest">
              Consult with an Artist
            </button>
          </div>
          <div className="relative h-[500px] w-full rounded-sm overflow-hidden border border-primary-container shadow-[0_20px_40px_-15px_rgba(128,0,0,0.04)] p-3 bg-surface">
            <div 
              className="w-full h-full bg-cover bg-center" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCrNk3JceOIQcB36bOPiJ5n4UaKe8quWh4ZIe8N137Zw1f4S_SlG1nS-31873FnZPYrLCnT2Dzj5w_FrIkLbbhPiYlckWGWQ6UlIRIL8ixwE3Ruf7cIcNq8ApsrOmcBi_ItbbJfY3pq4NwNIYQ-4aPeAXz56Whvcyg8_YW8NCj8Ty2CvJE1W9WsoUFGATrISdZpUUj0Slxl8lQ8mZsuoN-tMW8tWtBNXVVESi_6tMXyyvQRAVp8bdFEOO8ydD4y6CkVDkj1YKvsDWs')" }}
            ></div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-section-desktop overflow-hidden bg-surface-container-low">
        <div className="px-margin-mobile md:px-margin-desktop mb-12 text-center">
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-primary mb-4 italic">Grand Designs for Your Special Day</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
            Explore our curated collection of bespoke mandaps, each designed to frame your most cherished moments in unparalleled beauty.
          </p>
        </div>
        
        <div className="w-full px-4 md:px-8 py-8 relative">
          <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-8 touch-pan-x hide-scrollbar items-center">
            {mandapGallery.map((src, index) => (
              <div key={index} className="flex-none w-[80%] max-w-[300px] md:max-w-[400px] h-[500px] border border-primary-container bg-surface p-3 shadow-[0_20px_40px_-15px_rgba(128,0,0,0.04)] snap-center">
                <img alt={`Mandap design ${index + 1}`} className="w-full h-full object-cover" src={src}/>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
