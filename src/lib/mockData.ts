// src/lib/mockData.ts

export type Venue = {
  id: string;
  name: string;
  types: ("Gym" | "Yoga" | "Sports")[];
  distanceKm: number;
  rating: number;
  image?: string;

  // Details used on the Venue Details page
  description?: string;
  activities?: string[];
  address?: string;
};

export const VENUES: Venue[] = [
  {
    id: "1",
    name: "Urban Core Fitness",
    types: ["Gym"],
    distanceKm: 1.2,
    rating: 4.8,
    image: "https://picsum.photos/seed/gym1/1200/800",
    description:
      "A holistic approach to fitness with modern equipment and group classes. Welcoming for all levels.",
    activities: ["Weight Training", "Cardio", "Group Classes", "Personal Training"],
    address: "18 Main Street, Metropolis, CA 90210",
  },
  {
    id: "2",
    name: "Serene Mind Yoga & Pilates",
    types: ["Yoga"],
    distanceKm: 0.8,
    rating: 4.9,
    image: "https://picsum.photos/seed/yoga2/1200/800",
    description:
      "Soothing studio with beginner-friendly sessions and advanced flows to deepen your practice.",
    activities: ["Vinyasa", "Yin Yoga", "Pilates", "Meditation"],
    address: "220 Willow Ave, Metropolis, CA 90210",
  },
  {
    id: "3",
    name: "City Athletic Sports Complex",
    types: ["Sports"],
    distanceKm: 2.5,
    rating: 4.5,
    image: "https://picsum.photos/seed/sports3/1200/800",
    description:
      "Multi-sport facility with indoor courts and outdoor tracks. Ideal for teams and solo sessions.",
    activities: ["Courts", "Track", "Functional Training"],
    address: "99 River Rd, Metropolis, CA 90210",
  },
  {
    id: "4",
    name: "Lift Lab Barbell Club",
    types: ["Gym"],
    distanceKm: 3.1,
    rating: 4.6,
    image: "https://picsum.photos/seed/gym4/1200/800",
    description:
      "Strength-focused barbell club with coached small groups and open gym hours.",
    activities: ["Powerlifting", "Olympic Lifts", "Open Gym"],
    address: "402 Harbor St, Metropolis, CA 90210",
  },
  {
    id: "5",
    name: "Flow State Studio",
    types: ["Yoga"],
    distanceKm: 1.9,
    rating: 4.7,
    image: "https://picsum.photos/seed/yoga5/1200/800",
    description:
      "Bright studio offering hot and non-heated classes to match your energy.",
    activities: ["Hot Yoga", "Slow Flow", "Breathwork"],
    address: "77 Pine Blvd, Metropolis, CA 90210",
  },
];
