import { Check, Sparkles } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { membershipsData } from "../../data/memberships";

export default function Membership() {
  return (
    <section
      id="memberships"
      className="section-padding bg-background relative"
    >
      <div className="container-custom">
        <SectionHeading
          badge="Transparent Pricing"
          title="Invest In Your"
          highlightedWord="Physical Standard"
          subtitle="Choose the commitment level that matches your discipline. No hidden admission fees or cancellation penalties."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {membershipsData.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl flex flex-col justify-between p-8 transition-all duration-300 ${
                plan.popular
                  ? "bg-surface border-2 border-accent shadow-2xl shadow-accent/10 lg:-translate-y-2"
                  : "bg-surface/60 border border-white/5 hover:border-white/20"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-heading tracking-widest uppercase px-4 py-1.5 rounded-full flex items-center gap-1 shadow-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  Recommended
                </div>
              )}

              <div>
                {/* Plan Header */}
                <div className="border-b border-white/5 pb-6 mb-6">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed min-h-[32px]">
                    {plan.description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="font-heading text-4xl md:text-5xl font-bold text-white tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-muted text-sm">{plan.period}</span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-3.5 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-gray-300"
                    >
                      <div className="p-0.5 rounded-full bg-accent/10 text-accent flex-shrink-0 mt-0.5">
                        <Check className="h-4 w-4" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <a
                  href="#contact"
                  className={`w-full py-3.5 px-6 rounded-full font-heading uppercase text-sm tracking-wider flex items-center justify-center transition-all duration-300 ${
                    plan.popular
                      ? "bg-accent hover:bg-accent-hover text-white shadow-lg shadow-accent/25"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                  }`}
                >
                  {plan.ctaText}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
