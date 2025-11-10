const galleryItems = [
  {
    id: "before-after-1",
    sources: [
      { srcSet: "/picture-before x after/1. pic.avif", type: "image/avif" },
      { srcSet: "/picture-before x after/1. pic.webp", type: "image/webp" },
    ],
    fallback: "/picture-before x after/1. pic.jpeg",
    alt: "Tepovanie koberca pred a po - veľká miestnosť",
    description: "Kompletné čistenie koberca vo veľkej miestnosti",
  },
  {
    id: "before-after-2",
    sources: [
      { srcSet: "/picture-before x after/2. pic.avif", type: "image/avif" },
      { srcSet: "/picture-before x after/2. pic.webp", type: "image/webp" },
    ],
    fallback: "/picture-before x after/2. pic.jpeg",
    alt: "Komerčný koberec pred a po - odstránenie škvŕn",
    description: "Čistenie komerčného koberca - odstránenie škvŕn",
  },
  {
    id: "before-after-3",
    sources: [
      { srcSet: "/picture-before x after/3. pic.avif", type: "image/avif" },
      { srcSet: "/picture-before x after/3. pic.webp", type: "image/webp" },
    ],
    fallback: "/picture-before x after/3. pic.jpg",
    alt: "Tepovanie béžovej sedačky pred a po",
    description: "Dramatické obnovenie znečistenej sedačky",
  },
  {
    id: "before-after-4",
    sources: [
      { srcSet: "/picture-before x after/4. pic.avif", type: "image/avif" },
      { srcSet: "/picture-before x after/4. pic.webp", type: "image/webp" },
    ],
    fallback: "/picture-before x after/4. pic.JPG",
    alt: "Čistenie autosedačiek pred a po",
    description: "Profesionálne čistenie látkových autosedačiek",
  },
] as const;

export default function OurWorkSection() {
  return (
    <section id="our-work" className="our-work">
      <div className="container">
        <h2>Naša práca hovorí za nás</h2>
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <div key={item.id} className="gallery-item" aria-label={item.description}>
              <picture>
                {item.sources.map((source) => (
                  <source key={`${item.id}-${source.type}`} {...source} />
                ))}
                <img
                  src={item.fallback}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  width={480}
                  height={360}
                />
              </picture>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
