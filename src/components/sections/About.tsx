import { ShieldCheck, Target, Award, Clock, CheckCircle2 } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

export default function About() {
  const highlights = [
    {
      icon: <ShieldCheck className="h-6 w-6 text-accent" />,
      title: "Olympic-Standard Equipment",
      description:
        "Eleiko bars, calibrated competition plates, and biomechanically engineered pin-loaded machinery.",
    },
    {
      icon: <Target className="h-6 w-6 text-accent" />,
      title: "Data-Driven Progression",
      description:
        "Periodic 1RM testing, body composition tracking, and structured progressive overload cycles.",
    },
    {
      icon: <Award className="h-6 w-6 text-accent" />,
      title: "Certified Master Coaches",
      description:
        "Every trainer holds tier-one certifications (CSCS, ACE, NASM) with active CPR/AED credentials.",
    },
    {
      icon: <Clock className="h-6 w-6 text-accent" />,
      title: "24/7 Floor Availability",
      description:
        "Keyless biometric access 365 days a year so you never compromise on your training window.",
    },
  ];

  const quickPointers = [
    "Fully sanitized, climate-controlled workout floors",
    "Dedicated powerlifting platforms and turf lane",
    "Complimentary towel service and recovery lounge",
    "No lock-in contracts or hidden initiation fees",
  ];

  return (
    <section
      id="about"
      className="section-padding bg-surface/30 border-y border-white/5 relative"
    >
      <div className="container-custom">
        {/* Upper: About The Gym Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200&auto=format&fit=crop"
                alt="Gym Interior and Strength Area"
                className="w-full h-[400px] md:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Ambient accent glow */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-6 -right-6 w-48 h-48 bg-accent/10 rounded-full blur-3xl -z-10" />
          </div>

          <div className="space-y-6">
            <SectionHeading
              badge="Why Choose Us"
              title="More Than A Gym."
              highlightedWord="A Standard."
              subtitle="Training isn't just about how you look. It's about how you move, perform, and think under tension."
              center={false}
            />

            <p className="text-gray-300 leading-relaxed">
              We eliminated the gimmicks of big-box commercial fitness to build
              a facility centered entirely on progression. Whether your focus is
              progressive strength development, functional hypertrophy, or
              athletic conditioning, we supply the coaching, environment, and
              culture required to sustain long-term progress.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {quickPointers.map((point, index) => (
                <div key={index} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-200">{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-white font-heading px-8 py-3.5 rounded-full text-base uppercase tracking-wider transition-all duration-300"
              >
                Schedule A Facility Tour
              </a>
            </div>
          </div>
        </div>

        {/* Lower: 4-Pillar Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-surface border border-white/5 hover:border-accent/40 transition-colors"
            >
              <div className="p-3 bg-white/5 rounded-lg w-fit mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
