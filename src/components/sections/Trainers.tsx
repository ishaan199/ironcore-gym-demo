import { Award, CalendarCheck, Shield } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { trainersData } from "../../data/trainers";

export default function Trainers() {
  return (
    <section id="trainers" className="section-padding bg-background relative">
      <div className="container-custom">
        <SectionHeading
          badge="Elite Coaching"
          title="Trained By"
          highlightedWord="Industry Leaders"
          subtitle="No uncertified instructors. Our coaches hold internationally accredited credentials and focus on technical precision."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainersData.map((trainer) => (
            <div
              key={trainer.id}
              className="bg-surface rounded-2xl overflow-hidden border border-white/5 group hover:border-accent/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Trainer Image Container */}
                <div className="relative h-72 overflow-hidden bg-surfaceHover">
                  <img
                    src={trainer.imageUrl}
                    alt={trainer.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />

                  {/* Experience Badge */}
                  <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-md px-2.5 py-1 rounded-md text-xs font-semibold text-white border border-white/10">
                    {trainer.experience}
                  </div>
                </div>

                {/* Trainer Info */}
                <div className="p-6">
                  <div className="flex items-center gap-1.5 text-accent text-xs font-semibold uppercase tracking-wider mb-1">
                    <Shield className="h-3.5 w-3.5" />
                    <span>{trainer.certification}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-accent transition-colors">
                    {trainer.name}
                  </h3>

                  <p className="text-xs uppercase tracking-wide text-muted font-medium mb-4">
                    {trainer.role}
                  </p>

                  {/* Specialties List */}
                  <div className="space-y-1.5 pt-2 border-t border-white/5">
                    {trainer.specialties.map((spec, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs text-gray-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Consultation CTA */}
              <div className="p-6 pt-0 mt-auto">
                <a
                  href="#contact"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white/5 hover:bg-accent text-white text-xs font-heading uppercase tracking-wider transition-colors"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book Assessment
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
