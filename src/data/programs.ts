export interface Program {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tag: string;
}

export const statsData = [
  { value: "500+", label: "Active Members" },
  { value: "10+", label: "Expert Coaches" },
  { value: "8+", label: "Years of Impact" },
  { value: "20K+", label: "Workouts Done" },
];

export const programsData: Program[] = [
  {
    id: "strength",
    title: "Strength Training",
    description:
      "Build raw strength, optimize barbell mechanics, and increase muscular endurance with structured periodization.",
    iconName: "Dumbbell",
    tag: "Performance",
  },
  {
    id: "personal-training",
    title: "Personal Training",
    description:
      "1-on-1 coaching tailored directly to your biomechanics, injury history, and long-term athletic goals.",
    iconName: "UserCheck",
    tag: "Tailored",
  },
  {
    id: "weight-management",
    title: "Weight Management",
    description:
      "Sustainable fat loss and muscle retention through calorie-targeted workouts and lifestyle guidance.",
    iconName: "Flame",
    tag: "Transformation",
  },
  {
    id: "functional",
    title: "Functional Fitness",
    description:
      "Enhance mobility, core stability, rotational power, and everyday movement efficiency.",
    iconName: "Activity",
    tag: "Mobility",
  },
  {
    id: "hiit",
    title: "High Intensity (HIIT)",
    description:
      "Heart-rate spiking conditioning blocks engineered to boost VO2 max and burn maximal calories.",
    iconName: "Zap",
    tag: "Endurance",
  },
  {
    id: "group-training",
    title: "Group Training",
    description:
      "High-energy, coach-led team sessions where camaraderie drives accountability and effort.",
    iconName: "Users",
    tag: "Community",
  },
];
