"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  MessageSquare,
  CheckCircle,
  Send,
} from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

// PLACEHOLDER CLIENT DATA - Replace for live gym deployments
const GYM_CONTACT = {
  phone: "+91 98765 43210",
  whatsappNumber: "+919876543210",
  whatsappMessage:
    "Hi, I would like to book a free trial pass and get membership details.",
  email: "contact@ironcoregym.com",
  address: "Plot 42, Sector 18, Commercial Hub, Main Ring Road",
  hoursWeekday: "Mon – Sat: 5:00 AM – 11:00 PM",
  hoursSunday: "Sunday: 6:00 AM – 8:00 PM",
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    goal: "Strength & Muscle Gain",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${GYM_CONTACT.whatsappNumber.replace(
    /[^0-9]/g,
    ""
  )}?text=${encodeURIComponent(GYM_CONTACT.whatsappMessage)}`;

  return (
    <section
      id="contact"
      className="section-padding bg-surface/30 border-t border-white/5 relative"
    >
      <div className="container-custom">
        <SectionHeading
          badge="Take Action"
          title="Claim Your"
          highlightedWord="Free Trial Pass"
          subtitle="Experience the floor, meet our coaching staff, and discover what real structured training feels like."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Info & Quick CTAs */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Visit The Training Ground
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                Drop in during operational hours or schedule a consultation
                directly with one of our master trainers.
              </p>
            </div>

            {/* Contact Details Stack */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-surface border border-white/5">
                <MapPin className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs uppercase font-semibold text-muted">
                    Location
                  </div>
                  <div className="text-sm text-white font-medium">
                    {GYM_CONTACT.address}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-surface border border-white/5">
                <Clock className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs uppercase font-semibold text-muted">
                    Hours
                  </div>
                  <div className="text-sm text-white font-medium">
                    {GYM_CONTACT.hoursWeekday}
                  </div>
                  <div className="text-xs text-muted mt-0.5">
                    {GYM_CONTACT.hoursSunday}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-surface border border-white/5">
                <Phone className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs uppercase font-semibold text-muted">
                    Direct Line
                  </div>
                  <div className="text-sm text-white font-medium">
                    {GYM_CONTACT.phone}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-heading py-3.5 px-6 rounded-xl uppercase tracking-wider text-sm transition-colors"
              >
                <MessageSquare className="h-4 w-4" />
                WhatsApp Us
              </a>
              <a
                href={`tel:${GYM_CONTACT.phone.replace(/[^0-9+]/g, "")}`}
                className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white font-heading py-3.5 px-6 rounded-xl uppercase tracking-wider text-sm border border-white/10 transition-colors"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </div>
          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-7">
            <div className="bg-surface border border-white/10 rounded-2xl p-8 shadow-2xl relative">
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fade-up">
                  <div className="w-16 h-16 bg-accent/10 border border-accent/20 rounded-full flex items-center justify-center mx-auto text-accent">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h4 className="text-2xl font-bold text-white">
                    Free Pass Confirmed
                  </h4>
                  <p className="text-muted text-sm max-w-md mx-auto">
                    Thanks{" "}
                    <strong className="text-white">{formData.name}</strong>. Our
                    front desk coach will call you on{" "}
                    <strong className="text-white">{formData.phone}</strong>{" "}
                    within 2 hours to confirm your time slot.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-xs text-accent uppercase font-bold tracking-wider hover:underline"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase font-semibold text-muted mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase font-semibold text-muted mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase font-semibold text-muted mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase font-semibold text-muted mb-2">
                        Primary Fitness Goal
                      </label>
                      <select
                        value={formData.goal}
                        onChange={(e) =>
                          setFormData({ ...formData, goal: e.target.value })
                        }
                        className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-accent"
                      >
                        <option value="Strength & Muscle Gain">
                          Strength & Muscle Gain
                        </option>
                        <option value="Fat Loss & Conditioning">
                          Fat Loss & Conditioning
                        </option>
                        <option value="1-on-1 Personal Training">
                          1-on-1 Personal Training
                        </option>
                        <option value="Functional Mobility & Posture">
                          Functional Mobility & Posture
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-semibold text-muted mb-2">
                      Additional Notes / Questions (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Let us know your preferred training time or any injury history..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-heading text-base py-4 rounded-xl uppercase tracking-wider transition-all duration-300 transform active:scale-[0.99] shadow-lg shadow-accent/20"
                  >
                    <Send className="h-4 w-4" />
                    Book My Free Pass
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
