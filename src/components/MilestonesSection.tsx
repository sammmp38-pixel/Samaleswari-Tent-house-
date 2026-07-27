import { PartyPopper } from 'lucide-react';

const milestonesGallery = [
  {
    category: 'Quinceañera',
    title: 'Glamorous 15th Birthday',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8JlKD4_8s2PqOnNZQ1HUZsq882QudeQ8DyAnOuE7LA9kValy83UJP7TIpLLXSr54r_ZFdktrZqeGmndZOh1XsN39m6t7MdGxpAwJ7NI0ZzDgVOV5UZbQbPHOQZ-BbJ_ORHltACpKV7WicdSlhkofBVouqd2Bd0Qt6IZrqypnIGyGivKFcyqP5o_Wd6IyomOA1KTCtZy673ms3axC2-gHm71a4W9FVsWRhdcVKioCMXx3C1yFwAONepK2qJKf5X3CsE5rMONHz4Lw'
  },
  {
    category: '1st Birthday',
    title: "Niya's Whimsical Butterfly",
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOSjod6vzqq0cTiGZ5JxE1oWgiT4oR88hXUQhcrsQruklFSVmJx0T_DS9Bb5LNATdGInW1lkBWgIHGl-9mm1h6Hon_QFUy3HnkDyMHi8mL60eIc7LfYAkhc1btALnDY5oc9joV9-c7i_Q7-0pd20CMhj2eFiaXfL70vk7GheSbT9HhibF0QkxiGMO5_-cWWWfbGvLwBVf2LWzJdDYTL0AGx0Wku5bh7mFZOyLRYFlbHv3N9w0NUQUhB8-arqI7vauRoZNxXyjnA8o'
  },
  {
    category: 'Baby Shower',
    title: 'Sophisticated Baby in Bloom',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNVuI3ku6jd8UOQXrCA3vlz2fs_hgJlcaXlSFuX-F8OqWvk1-WE4904grSssrz8cTHdOva6fQEvl9MJvSY0NQSAnAndWZROf10dsmo0G4-SuaK5a-WP1iRi4sffLWJcBiS1wHsPCDERwOx0Q6M4I1bYTwiwlxyhKm-puzsfrc1X12Nmc14Wgo-32rhVpizEs36aTKctDSFwsSYLlEbzWardHnSWHJu7LCJEMTbWvroSiNiTmPgtnFTQKfkFbAA6-Q4be9aG6gP2zY'
  },
  {
    category: 'Gender Reveal',
    title: 'Elegant Boy or Girl Reveal',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdkpHyCLUayhdV8DtJauPUoVZWSuI9Va4GEBg4ZSOL1GYsTHjvZUcLdPw4sLIwZN5yA3nJCyvRv73OOnQwz9hvggBSWMzDIkHeMqDdN_nrR5flRQvJ1ehmQ_c1DujyS3HpGUYWGKIY_JNYYQ6s_xfGNm44Pi1CoTRX5zCSaMn6CLwTdM7Fm_2vt1urZZq5xZBImqshrngBTzx4bqzocCofGhNo8wVaxETwsZ6CAaqTqnORjpJO9_qKVk6YBi9NkJF8IjD0KGdCZQw'
  },
  {
    category: 'Adult Birthday',
    title: 'Luxurious Gold & Burgundy',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOqDI2JFFW-6UFXkYYyn6G35YRnnuQdG2O_5_tG3o7S1-Ep1u_OMOMtfw89ahJ13l-kSW_5ftQ8Pdk-4abcGkaRlPubOFLGy9EKm-KfYMjHxFOteeF5q_Di9ePgknXE6KUNn9sqJ__pVulJXHT94-OQJ5MeiQBaVnf7kbh-xfyld2WWhZQ7RB71eq6UEL-TUCks548cPnqUDyD-rqMM1dSTzK1hfeh_FgdFSdLrUsDpD_mKqzlbq57qs_seA4JB_C7xU2hlGMl_8M'
  },
  {
    category: 'Outdoor Soirée',
    title: 'Pastel Garden Picnic',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD12oBMmZ7sr9eFlaiI7NVxqe10OQ-j__2OEmjWwsJj9_GxnQf9N-T6GfWQ2aARJ-yMKuelboLzNDOC786IBui6yS_YgFkYfA1oX7Wbrv2r5l5ZyDl_R0_N2hL7BxVqkz71oYFHnXSxLYMrh304T988r57i7cQvo7cckUrpAf6_aAqqTC9_ABoYSW5xijAJ02rgKh1j7z-TkVZg2saqnHjQ3LzdK81BBKPjDOdv4UjuNf_xTyncKPMOvGgZkKqNQhvHGaNXxu70ASY'
  },
  {
    category: 'Intimate Event',
    title: 'Warm Sunset Celebration',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAeWyKc0Mm_s-X2E2Uv-bc2ViuloM15pKiV_hTp5qKLzQ2JZ6VDVFfBpACpZ7ZIDLmHp5z-PGNf5CKZnjLprY47JVSjVrlVNzjFcJi8T_9Y8NqNVg73WSOTMF-oqW8_EKkNf2rzRdyQa8qMaWFRWWr8pHt6vGgIARLK3-cvN779qhbBlVHWf6Bcl19ySNQlI88aTVaTpyW4914_jyqiZCfY-Bp-ksBTuBiXTJ8Fk_lMGrihfYAx_T8VSoGu19u5u0O4fV2XdI8jbI'
  },
  {
    category: 'Royal Celebration',
    title: 'Gold-Trimmed Throne Lounge',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCEcPePW9xXCWsZvQnDjSHyaapjleagH3ercBoJYrmoJciP-UOzX3VlW1jEy1LRIIipEnkSmna4CtV_pQIIdoSYD_XwM6x3rHUmFajFL4P2HejQalmquFuJxg8ztbbnrBEVzfN8HOU8QgOkXpM_Ro4AJaFhXmm5rHHkIh73GihEHPiGMLtz7UL5SmUltXbb5VDc17aNjK20apH5XfVfmI2GtWOV6C1eRA0i3GJhwWKQ10qySKujDC2vzNod3Nw62dNsmcy9nl1lWc'
  },
  {
    category: 'Modern Minimalist',
    title: 'Sage Green & Gold Drape',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBG5CVmjuoUWmpcfi4jaqviYq0aaJge710nBXvQyr5a-d7uGH15l-7kRUkaTptTKytCxQlBOl7rH2Bx-7BB79T9JLCQeArsGLx9VxPiaGWrTUaKEJjSINapfvO0ESxas1RJhwRaueu-lJkq5ciWS2F8x_nWGB_4fjN_Anyge0cOl-qdUVJoZjPhxBMjOpIjV7nXQHwWPhsmRAI8uQKqgZLS1-SCoB1giTLHqhPR_xhX9-5rwiuebrKczqnDgTseg762jJZjIMNFz8w'
  }
];

export function MilestonesSection() {
  return (
    <>
      <section className="py-section-mobile md:py-section-desktop overflow-hidden bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-primary-container pb-8 gap-6">
            <div>
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-primary">Joyous Milestones</h2>
              <p className="font-body-md text-on-surface-variant mt-2 max-w-2xl">
                A cinematic journey through our most beloved birthday and baby shower transformations.
              </p>
            </div>
            <div className="flex items-center gap-4 text-primary">
              <PartyPopper size={36} className="text-primary" />
              <span className="font-label-lg text-label-lg uppercase tracking-widest">Selected Works</span>
            </div>
          </div>
        </div>

        <div className="w-full px-4 md:px-8 relative">
          <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-8 touch-pan-x hide-scrollbar items-center">
            {milestonesGallery.map((item, index) => (
              <div key={index} className="flex-none w-[85%] max-w-[320px] md:max-w-[400px] h-[450px] md:h-[550px] snap-center relative overflow-hidden group">
                <img 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src={item.src} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 md:p-8 text-on-primary">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest mb-2 text-primary-fixed">{item.category}</span>
                  <h3 className="font-headline-md text-headline-md">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section-mobile md:py-section-desktop bg-background">
        <div className="max-w-4xl mx-auto text-center px-margin-mobile">
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-primary mb-8 italic">Ready to bloom?</h2>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto mb-12">
            Every milestone deserves a frame as beautiful as the memory itself. Let's design your next masterpiece together.
          </p>
          <div className="relative inline-block group">
            <div className="absolute inset-0 bg-primary-fixed blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            <button className="relative bg-primary text-on-primary px-8 md:px-12 py-4 md:py-6 font-label-lg text-label-lg uppercase tracking-[0.2em] hover:bg-secondary transition-colors duration-500">
              Inquire About Your Date
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
