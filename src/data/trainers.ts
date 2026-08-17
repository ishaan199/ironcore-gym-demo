export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  experience: string;
  imageUrl: string;
  certification: string;
}

export const trainersData: Trainer[] = [
  {
    id: "alex-sharma",
    name: "Alex Sharma",
    role: "Head of Strength & Conditioning",
    specialties: [
      "Powerlifting",
      "Hypertrophy Periodization",
      "Barbell Biomechanics",
    ],
    experience: "9+ Years Experience",
    certification: "CSCS / NSCA Certified",
    imageUrl:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "riya-mehta",
    name: "Riya Mehta",
    role: "Senior Performance & Mobility Coach",
    specialties: [
      "Functional Movement",
      "Mobility Rehab",
      "Olympic Weightlifting",
    ],
    experience: "7+ Years Experience",
    certification: "ACE Certified / FMS Level 2",
    imageUrl:
      "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "arjun-kapoor",
    name: "Arjun Kapoor",
    role: "Metabolic Conditioning & HIIT Lead",
    specialties: [
      "VO2 Max Training",
      "Endurance Conditioning",
      "Athletic Prep",
    ],
    experience: "6+ Years Experience",
    certification: "NASM-PES Certified",
    imageUrl:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "neha-verma",
    name: "Neha Verma",
    role: "Body Composition & Nutrition Specialist",
    specialties: [
      "Targeted Fat Loss",
      "Macro Periodization",
      "Lifestyle Coaching",
    ],
    experience: "8+ Years Experience",
    certification: "Precision Nutrition L2 / ISSA",
    imageUrl:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800&auto=format&fit=crop",
  },
];
