import SectionHeading from "../ui/SectionHeading";

export default function Gallery() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop",
      title: "Strength & Powerlifting Zone",
      category: "Heavy Iron",
      span: "md:col-span-2 md:row-span-2",
    },
    {
      src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop",
      title: "HIIT & Conditioning Floor",
      category: "Endurance",
      span: "col-span-1",
    },
    {
      src: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop",
      title: "Dumbbell & Free Weight Bays",
      category: "Hypertrophy",
      span: "col-span-1",
    },
    {
      src: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
      title: "Functional Turf & Sled Track",
      category: "Performance",
      span: "col-span-1",
    },
    {
      src: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=800&auto=format&fit=crop",
      title: "1-on-1 Coaching & Mobility Bay",
      category: "Personal Training",
      span: "col-span-1",
    },
  ];

  return (
    <section className="section-padding bg-surface/30 border-y border-white/5 relative">
      <div className="container-custom">
        <SectionHeading
          badge="The Facility"
          title="Built For"
          highlightedWord="Performance"
          subtitle="Take a look inside our training grounds. Clean, high-spec equipment engineered for serious lifters."
        />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[220px]">
          {images.map((item, index) => (
            <div
              key={index}
              className={`relative rounded-2xl overflow-hidden group border border-white/5 bg-surface ${item.span}`}
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute bottom-4 left-4 right-4 flex flex-col justify-end">
                <span className="text-[10px] uppercase font-semibold text-accent tracking-widest mb-1">
                  {item.category}
                </span>
                <h3 className="text-white font-heading text-lg tracking-wide group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
