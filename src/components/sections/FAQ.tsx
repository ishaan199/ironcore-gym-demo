"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { faqData } from "../../data/faq";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("1");

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="section-padding bg-background relative">
      <div className="container-custom max-w-4xl">
        <SectionHeading
          badge="Got Questions?"
          title="Frequently Asked"
          highlightedWord="Questions"
          subtitle="Everything you need to know about our memberships, coaching protocols, and trial sessions."
        />

        <div className="space-y-4">
          {faqData.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-surface rounded-xl border border-white/5 overflow-hidden transition-colors hover:border-white/15"
              >
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full py-5 px-6 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-heading text-lg font-bold text-white tracking-wide">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-accent flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-gray-300 leading-relaxed border-t border-white/5">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
