import { Star, Quote, TrendingUp } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { testimonialsData } from "../../data/testimonials";

export default function Testimonials() {
  return (
    <section
      id="results"
      className="section-padding bg-surface/30 border-t border-white/5 relative"
    >
      <div className="container-custom">
        <SectionHeading
          badge="Real Results"
          title="Measured By"
          highlightedWord="Performance & Health"
          subtitle="Real outcomes from individuals who committed to structured training, guided nutrition, and consistent effort."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="card-base relative flex flex-col justify-between"
            >
              <div>
                {/* Result Highlight Pill & Rating */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-accent text-accent"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted uppercase font-semibold">
                    {item.duration}
                  </span>
                </div>

                {/* Measurable Metric */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-6">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>{item.result}</span>
                </div>

                {/* Quote */}
                <div className="relative mb-6">
                  <Quote className="h-8 w-8 text-white/5 absolute -top-4 -left-2 -z-10" />
                  <p className="text-gray-300 text-sm leading-relaxed italic">
                    "{item.quote}"
                  </p>
                </div>
              </div>

              {/* Member Profile */}
              <div className="pt-4 border-t border-white/5">
                <div className="font-heading text-lg font-bold text-white tracking-wide">
                  {item.name}
                </div>
                <div className="text-xs text-muted uppercase tracking-wider">
                  {item.program}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
