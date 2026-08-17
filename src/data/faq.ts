export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FAQItem[] = [
  {
    id: "1",
    question: "Do you offer beginner-friendly programs?",
    answer:
      "Yes. Every member begins with an orientation and movement screen. Our coaches scale barbell weights, volume, and conditioning work directly to your current fitness level.",
  },
  {
    id: "2",
    question: "Is there a free trial before committing?",
    answer:
      "Absolutely. You can claim a complimentary 1-day facility pass and fitness assessment by submitting the form below or messaging us on WhatsApp.",
  },
  {
    id: "3",
    question: "How does 1-on-1 Personal Training work?",
    answer:
      "Your assigned coach develops a custom periodized program, audits your lifting technique in real-time, monitors recovery metrics, and guides your nutritional targets.",
  },
  {
    id: "4",
    question: "What are the facility operating hours?",
    answer:
      "Our standard staffed coaching hours run Monday to Saturday from 5:00 AM to 11:00 PM, and Sunday from 6:00 AM to 8:00 PM. Elite members receive 24/7 keyless biometric access.",
  },
  {
    id: "5",
    question: "Are there any hidden joining fees or long lock-in contracts?",
    answer:
      "No. We believe in transparent pricing. All memberships are straightforward with no hidden maintenance fees or mandatory lock-in clauses.",
  },
];
