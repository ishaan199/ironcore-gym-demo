export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
}

export const membershipsData: MembershipPlan[] = [
  {
    id: "monthly",
    name: "Monthly Access",
    price: "₹1,999",
    period: "/month",
    description: "Flexible month-to-month access with zero lock-in commitment.",
    popular: false,
    ctaText: "Get Started",
    features: [
      "Full gym floor access",
      "Biometric access from 5:00 AM - 11:00 PM",
      "Locker room & shower access",
      "1 Complimentary fitness assessment",
      "General floor trainer support",
    ],
  },
  {
    id: "quarterly",
    name: "Quarterly Pro",
    price: "₹4,999",
    period: "/3 months",
    description:
      "The optimal timeline for establishing noticeable strength & physique adaptation.",
    popular: true,
    ctaText: "Join Most Popular",
    features: [
      "24/7 unlimited facility access",
      "Full gym floor & functional turf zone",
      "2 1-on-1 Personal Training sessions",
      "Monthly body composition & 1RM tracking",
      "Access to all group training classes",
      "Complimentary recovery zone access",
    ],
  },
  {
    id: "annual",
    name: "Annual Elite",
    price: "₹14,999",
    period: "/year",
    description:
      "Maximum long-term value for dedicated athletes seeking peak year-round results.",
    popular: false,
    ctaText: "Claim Elite Pass",
    features: [
      "24/7 priority facility access 365 days",
      "6 1-on-1 Personal Training sessions",
      "Quarterly macro & nutrition protocol review",
      "Unlimited group & HIIT sessions",
      "Free guest pass (1 per month)",
      "Priority locker reservation & towel service",
    ],
  },
];
