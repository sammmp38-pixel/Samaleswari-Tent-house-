const servicesData = [
  {
    title: 'Weddings',
    description: 'Elegant wedding décor, mandap setups, floral decoration, lighting, tents, and complete venue styling.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLuiTRT-jh_HrTGYWO-eqbw7k_sEtBLqMHLvY7BLLx-tCAy0VjiLVwMSK3EuRfDG7uhnmNqNVo9EXGlEUWyoIKAEpon-8vqsKGIA4-Px-S2CCrq3rC0hR7K_PUGQxktRmkemha2bkX3PgnDMnJMzqEejjP9xqwSlQ1couILxLi_P8CQ_uXdtdMDjEtc_v4c9wQFCWBc7Q6EPj54anoNm1hbyK7d-2zgW6a2c-tulPH24cCbeWHReT8OE-w'
  },
  {
    title: 'Birthday Parties',
    description: 'Fun and colorful themes, creative backdrops, lighting, stage decoration, and celebration setups.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjpBb4qd_9F7-1OFu0CyrnHtpD2dO-PHy70umOZlMv1hzJBciX6_WVfShO-smBavkLgZ0vbENrJ4ubXG38wwUSmRXcyj5BzIOacx-OEYJliC0051nZEPzbrcvB_Nh7uOWx0LEX8s6rSwhblKMStdzH5EX0aaffYVAvN2wjSvzzBEehUvfCB1uwlUH30V-0_HFKg2ScRE2b3jDtUt4KL4zOyWen27P-gjygah5p3mgTo54IU2J95doEBizBJI5vDjZOyOG84_i58w'
  },
  {
    title: 'Engagement & Ring Ceremony',
    description: 'Beautiful stage and venue decoration designed to make your special day unforgettable.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7FnBAY3D2IuME1qdLRDLqFnRobDRCSqqIE7x--vuvvq5cDeoh2Wn0IxEzB3FI1E7a4WWha64IFfn_vu0PDK5RcPhWobTv9j4K2f5hgi-75PAo7Zo2AEeHRGUrIKLe22PzChaLfFtqhFQlzNBtihITtreIXlAhH_P1FWRbYGlv4HAGeeb5WeRUFoGsR2LM4EPn9cWStLSuknr0ttTz8A_93y5hbwRlNa2FFSnc7--Mn5g5xomu1Em96aO7j9CoGvZp2ZOsVkT9cw'
  },
  {
    title: 'Haldi & Mehendi',
    description: 'Vibrant, colorful, and Instagram-worthy setups for your pre-wedding celebrations.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLv0jLZmf0X89CM4XtCT-g_WHsMOFduKZfJj00rT9G9Ls6J3YHlxn-hxIuqlHMikjwjbwyOLR_fLde2y7xdfnpcfVV-bmcn1F_iU5aAUMN333I3I_zxM2MNtFj_fLj2ms57D3wzVhaqGz_75N9hhIEx96PHHgw7NdJhUNPb6MZgNnspJ64SpuBDG5OMEonjZ4UQ_KQfqFJLJbnJHBEkomYePaNe1GrD0oSau6dBQFmsdgeKh9KkXawOWGg'
  },
  {
    title: 'Sangeet & Reception',
    description: 'Stylish lighting, stage décor, floral arrangements, and complete reception setups.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlyXGBVI7nSZzAhxt-EECLLSO_C8oKD1qfSF2AYpiP9yR3Nz1ELQRNcGMmGnxGwkRjcc2iXzviAc-EJ_qSRFRfKMX5DlN7RSXnW4RIADjD9MHCUnaD6AQZFshC8njfnf3RhhzM6xfFZV5rErWw8DV5P-jNE19RkD_B1LUXPY77-fhHmlA-KA4FXYkEGQkfiED4pq-WMiqUgB0t1Co81RSTFVEbTfKalHhZM6rzRbQMcq9914jn7_ckAwTlBfKUH4bgbVHdWubfBA'
  },
  {
    title: 'Anniversary Celebrations',
    description: 'Romantic and elegant décor for memorable anniversary celebrations.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLtQQgoLBv4L-KkxQLgesqsUtogSoLMltL7xCBoiC5Ppi0GLQWPF9Z5xuLZxJX9hu_Dst6HNxAZo7V_YXX0zxxxAHBjBfVq6iAdCJMzOXJe1_2gLP7ql8Jeo0zZVnpWzA4uOgmnziS056ziOE7k0noBw8lyUulz9F4_QRnuytrzIJ5VA5dCZXZnVCAhj9Pliuj0UPBuKXKG-pSslfLz7x5ejuJmbPnm6tbB8Kx-VA1BL30DTZeK1VvKV'
  },
  {
    title: 'Corporate Events',
    description: 'Professional tent, stage, lighting, and event arrangements for corporate functions and gatherings.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDG7nwMirWg3tuCRv5uPcIc-TmvlDc-mVZOxlDl1jv8g_kcAdVmNH8UB_N1tcAYq57-PuZGrfPOPc-W0NDNwcq2n_hA6lIr6Qx9aMcB-o625czoIWB9xQFUNCDGJgS_9rDP522rne8bqYbe5aHezUcQ1ypMksNq7SLZo1ovSBPefHDFSMiDgMk14GG9cM5SdkmY1EIigNrq8TS2MiYz8TU7EUn1OTKjm_WLymXJHkW7mX6D6jKbmpS_SuL29PBiroCqJhxoBbBP7A'
  },
  {
    title: 'Cultural & Religious Events',
    description: 'Traditional and respectful setups for cultural programs, festivals, pujas, and religious celebrations.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUvTMpfLwmAB2SCzCV2RC8g06MSek0XLFw7ov_VRuC1K7Hu2sm5pvASq16yU7LKtCV3isZhfEeDCl-vx03ZwQ629ESXwtKthOAA16KdVQO0G4P1R8117jAgUd2yyFrZ0mngNtcyM4Sog0rrL4y08XP5lU6PUBj0Rr_8S5MH98PwZurrWBgegrBiogmzANXjMNr8Yovuu6MgMiRMcYu_XjViP4Gz1eMeHx1oahkKnvu9T176uUnC6H0rfk-YkxJ-PifrBcrbEIeoQ'
  },
  {
    title: 'Private Parties',
    description: 'Customized décor and event arrangements for every special occasion.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNKnruc6ucL4KxGzWgjN1K8iEaZ1NmwWd14SH_d1SDX5oO-fXWSDC15-2Dmwsj4V1CXqtPA9P-jkah574bp6XnE71k40leNrkWWanmI4Wub5XvnBrbQgK6kfxzXM-vo0oevdr3EXiY0Tu0Fgck_o15sanKU2eaVk1qrL1FJlDJBndlkRsg9jL6_YDPyfFr3PjXRsIw3YX9QpJ9vxP2mHTJyiuthudC_wHuZ5j7SMbLrBb_qXL5Cztpb2IvIJ2iVqhbIgutag1Zqg'
  }
];

export function Services() {
  return (
    <section className="py-section-mobile md:py-section-desktop px-margin-mobile md:px-margin-desktop bg-surface-container-lowest overflow-hidden" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center animate-on-scroll">
          <span className="text-primary font-label-lg tracking-[0.2em] uppercase block mb-4">Our Specializations</span>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Comprehensive Event Categories
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {servicesData.map((service, index) => (
            <div key={index} className="group cursor-pointer animate-on-scroll">
              <div className="relative h-72 overflow-hidden mb-6 border border-primary/10">
                <img 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src={service.image} 
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary mb-2 italic">{service.title}</h3>
              <p className="text-on-surface-variant font-body-md text-body-md">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
