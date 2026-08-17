import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center pt-20"
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-background/80 bg-gradient-to-t from-background via-background/60 to-transparent"></div>

      <div className="container-custom relative z-10 text-center px-4 animate-fade-up">
        <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-accent font-semibold tracking-widest uppercase text-sm mb-6 backdrop-blur-sm">
          Premium Fitness Facility
        </span>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          BUILT FOR THOSE <br className="hidden md:block" />
          <span className="text-accent">WHO TRAIN.</span>
        </h1>

        <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
          Push your limits. Build strength. Transform your body and mindset with
          structured training, expert coaching, and a community that keeps you
          moving.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-heading text-lg px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 uppercase tracking-wider">
            Start Your Journey
            <ArrowRight className="h-5 w-5" />
          </button>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white font-heading text-lg px-8 py-4 rounded-full transition-all duration-300 hover:bg-white/5 uppercase tracking-wider">
            Explore Programs
          </button>
        </div>
      </div>
    </section>
  );
}
