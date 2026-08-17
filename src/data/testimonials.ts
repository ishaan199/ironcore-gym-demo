export interface Testimonial {
  id: string;
  name: string;
  program: string;
  result: string;
  duration: string;
  quote: string;
  rating: number;
}

export const testimonialsData: Testimonial[] = [
  {
    id: "1",
    name: "Vikram Malhotra",
    program: "Strength Periodization",
    result: "+45kg on Barbell Lifts",
    duration: "6 Months",
    quote:
      "I spent three years spinning my wheels at generic gyms without gaining strength. Alex corrected my technique on day one. Structured overload made all the difference.",
    rating: 5,
  },
  {
    id: "2",
    name: "Sneha Reddy",
    program: "Weight Management & Nutrition",
    result: "11kg Fat Loss & Core Strength",
    duration: "4 Months",
    quote:
      "The combination of nutritional tracking and metabolic conditioning was sustainable. No crash dieting, just steady consistency and accountability.",
    rating: 5,
  },
  {
    id: "3",
    name: "Karan Patel",
    program: "Functional Mobility & Athlete Prep",
    result: "Eliminated Chronic Back Pain",
    duration: "5 Months",
    quote:
      "As an IT professional, sitting 9 hours a day wrecked my posture. Riya's mobility programming gave me pain-free movement back inside two months.",
    rating: 5,
  },
];
