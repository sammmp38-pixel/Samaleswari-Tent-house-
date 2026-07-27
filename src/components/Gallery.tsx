const galleryImages = [
  {
    alt: 'A sprawling luxury wedding pandal at twilight',
    src: 'https://lh3.googleusercontent.com/aida/AP1WRLtQQgoLBv4L-KkxQLgesqsUtogSoLMltL7xCBoiC5Ppi0GLQWPF9Z5xuLZxJX9hu_Dst6HNxAZo7V_YXX0zxxxAHBjBfVq6iAdCJMzOXJe1_2gLP7ql8Jeo0zZVnpWzA4uOgmnziS056ziOE7k0noBw8lyUulz9F4_QRnuytrzIJ5VA5dCZXZnVCAhj9Pliuj0UPBuKXKG-pSslfLz7x5ejuJmbPnm6tbB8Kx-VA1BL30DTZeK1VvKV'
  },
  {
    alt: 'Close-up of an intricate floral mandap',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsI68rz92lTg7syzu-ZiCVbT77tH8BibgLZ4ifT5_jJ6wGEQ2Pkm6kwSfa2Rw0OdVQjAAXtDbJmXdOWz13e0k4N8KmN8VZDR19YV067fGydINeFOE-GSMvL5mb59eIT3BVQEVmS7djAt_ulUAU_zfeVWb0ktf8RmLN23fIASF0E9VVAIVd8ZCoe1ZptLYMlh8QzLhaBsEu0Yl4eKCYihoafEZK1MmaQy9LCkXCABXU8InRtWqGjJXaDw-1U7MsQl2PGsb-kac19w'
  },
  {
    alt: 'Grand entrance to a luxury wedding venue',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCM1aCnoXmQMy4NkKprfsGrG51JNlOwM6UbDJVMy62NzHk2-CbTDtncpZ9VpP5mbaSL-qdwS7ZnU5d87EJDNrUqhl9jLMZ75X1DXhEzQvo5ndiei8mQvPCrr5wevuJMKAIyYZ0PgMI-HdNO-lThYMGUDlCto1Akfcg-iYAmOYMB9YPKQIh7x6J7o8ZpXPlPqxW-To8wz3wExgR4YqjR3TMGbsJb3rMrRlUsq3_wzDui7IYmA7JSMa3CRfeMStVUHUX1esbDP4LXEA'
  },
  {
    alt: 'Overhead shot of a banquet hall set for a royal wedding',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFkVK0Jh08kEZyneJUaw0IB13G7GtMLE_5_9gc7_hPbenBVazEUfR3XtsR-pQJEkQQlXmhIK0-wgMELiOfZxtLxWf4DRgEwfuIvQPPyul-zHACTWndsz8x04sAXFOaiUepZ29uBq8HIOojQTeFhEPbBTzXhHSw7G8h10WfilBIwqoN6ZTelPJc7ZIVF2MOW4DZGOD_NQiRjJmI_IBs5rTLZrFesW7xcKaDYObb4krNqaZaxylzCp9vKBFYDPAQMGle-S6UoJK_Aw'
  }
];

export function Gallery() {
  return (
    <section className="py-section-mobile md:py-section-desktop overflow-hidden bg-surface" id="gallery">
      <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto flex justify-between items-end mb-12 animate-on-scroll">
        <div>
          <span className="text-primary font-label-lg tracking-[0.2em] uppercase block mb-4">Portfolio</span>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Recent Highlights
          </h2>
        </div>
        <a className="text-primary font-label-lg uppercase tracking-widest border-b border-primary hover:text-secondary hover:border-secondary transition-all pb-1" href="#">
          View All
        </a>
      </div>
      <div className="flex gap-6 overflow-x-auto no-scrollbar pb-10 px-margin-mobile md:px-margin-desktop">
        {galleryImages.map((image, index) => (
          <div 
            key={index} 
            className="flex-shrink-0 w-80 md:w-[450px] aspect-[4/5] bg-surface-container border border-primary/5 p-2 overflow-hidden group animate-on-scroll"
          >
            <img 
              alt={image.alt} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              src={image.src} 
            />
          </div>
        ))}
      </div>
    </section>
  );
}
