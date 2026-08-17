import {
  Dumbbell,
  UserCheck,
  Flame,
  Activity,
  Zap,
  Users,
  ArrowUpRight,
} from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { statsData, programsData } from "../../data/programs";

const iconMap: Record<string, React.ReactNode> = {
  Dumbbell: <Dumbbell className="h-7 w-7 text-accent" />,
  UserCheck: <UserCheck className="h-7 w-7 text-accent" />,
  Flame: <Flame className="h-7 w-7 text-accent" />,
  Activity: <Activity className="h-7 w-7 text-accent" />,
  Zap: <Zap className="h-7 w-7 text-accent" />,
  Users: <Users className="h-7 w-7 text-accent" />,
};

export default function Programs() {
  return (
    <section id="programs" className="relative bg-background">
      {/* Stats Bar */}
      <div className="border-y border-white/5 bg-surface/50 backdrop-blur-sm -mt-10 relative z-20 container-custom rounded-2xl shadow-2xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 px-6 text-center">
          {statsData.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <div className="font-heading text-3xl md:text-5xl font-bold text-white tracking-wide">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm uppercase tracking-wider text-muted font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Programs Grid */}
      <div className="container-custom section-padding">
        <SectionHeading
          badge="What We Offer"
          title="Engineered For"
          highlightedWord="Peak Results"
          subtitle="Every program is rooted in exercise science, led by certified coaches, and scaled to your baseline."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {programsData.map((program) => (
            <div
              key={program.id}
              className="card-base group relative flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:border-accent/30 transition-colors">
                    {iconMap[program.iconName]}
                  </div>
                  <span className="text-xs uppercase font-semibold text-muted bg-white/5 px-2.5 py-1 rounded">
                    {program.tag}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                  {program.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-6">
                  {program.description}
                </p>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-white group-hover:text-accent transition-colors mt-auto"
              >
                Learn More
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
