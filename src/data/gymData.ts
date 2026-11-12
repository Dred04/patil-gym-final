import { BatchInfo, EquipmentCategory, GalleryItem, VerifiedReview } from '../types/gym';

export const GYM_DETAILS = {
  name: "Patil's Fitness Gym",
  legalName: "Patil's Fitness Gym Dharwad",
  tagline: "Dedicated Strength & Conditioning in Dharwad",
  phone: "+91 74835 82862",
  phoneRaw: "917483582862",
  address: "F2JF+J7R, Dharwad, Karnataka 580006",
  landmark: "Near Murgamath, Dharwad",
  city: "Dharwad",
  state: "Karnataka",
  postalCode: "580006",
  plusCode: "F2JF+J7R",
  instagramUrl: "https://www.instagram.com/patilsfitnessgym/",
  instagramHandle: "@patilsfitnessgym",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Patil%27s+Fitness+Gym%2C+Dharwad%2C+Karnataka",
  whatsappUrl: "https://wa.me/917483582862?text=Hi%20Patil%27s%20Fitness%20Gym%2C%20I%20am%20interested%20in%20visiting%20the%20gym%20and%20enquiring%20about%20membership.",
  rating: 4.7,
  reviewCount: 66,
  hours: {
    morning: "6:00 AM – 9:00 AM",
    evening: "6:00 PM – 9:30 PM",
  }
};

export const BATCH_SCHEDULE: BatchInfo[] = [
  {
    id: "morning",
    label: "Morning Session",
    timeRange: "6:00 AM – 9:00 AM",
    startHour: 6,
    startMinute: 0,
    endHour: 9,
    endMinute: 0,
    idealFor: "Early risers, high energy metabolic training & morning strength sessions",
    days: "Monday – Saturday"
  },
  {
    id: "evening",
    label: "Evening Session",
    timeRange: "6:00 PM – 9:30 PM",
    startHour: 18,
    startMinute: 0,
    endHour: 21,
    endMinute: 30,
    idealFor: "Post-work & college workouts, heavy compound lifts & endurance routines",
    days: "Monday – Saturday"
  }
];

export const VERIFIED_EQUIPMENT: EquipmentCategory[] = [
  {
    id: "free-weights",
    name: "Free Weights Zone",
    tagline: "Solid iron plates and precision dumbells",
    description: "Equipped with heavy-duty hex dumbbells, cast-iron weight plates, and Olympic barbells for essential progressive overload and functional power building.",
    items: [
      "Two-tier heavy-duty dumbbell racks (incremental weights)",
      "Standard Olympic barbells with precision knurling",
      "Cast iron and rubber-coated Olympic weight plates",
      "Flat and multi-angle adjustable utility workout benches",
      "Power lifting and heavy barbell squat rack stand"
    ],
    focusAreas: ["Chest Press", "Overhead Press", "Squats & Lunges", "Deadlifts", "Arm Conditioning"],
    imageUrl: "/assets/aistudio/unnamed__3__b7cea3b5.webp",
    imageAlt: "Patil's Fitness Gym two-tier heavy dumbbell rack with custom yellow-and-black PATILS branding and heavy iron dumbbells",
    objectPosition: "object-[50%_72%]"
  },
  {
    id: "resistance-machines",
    name: "Resistance & Cable Stations",
    tagline: "Targeted hypertrophy and controlled mechanics",
    description: "Selectorized and plate-loaded machines engineered to isolate muscle groups safely with smooth biomechanical motion and adjustable resistance pins.",
    items: [
      "Commercial dual cable crossover system with multi-grip attachments",
      "Lat pulldown station with wide and close grip bars",
      "Seated low cable row machine for mid-back development",
      "Plate-loaded chest press and seated shoulder press apparatus",
      "Leg extension and seated leg curl lower-body apparatus"
    ],
    focusAreas: ["Back Hypertrophy", "Lat Development", "Pectoral Isolation", "Quad & Hamstring Strength"],
    imageUrl: "/assets/aistudio/1793107153141_666841f0.png",
    imageAlt: "Patil's Fitness Gym custom yellow-and-black selectorized resistance machines, bench press, preacher curl, and leg extension stations",
    objectPosition: "object-[46%_40%]"
  },
  {
    id: "cardio-conditioning",
    name: "Cardio & Warm-up Section",
    tagline: "Cardiovascular endurance and active warmup",
    description: "Dedicated aerobic training zone designed to elevate heart rate, build stamina, and prepare joints for intense training sessions.",
    items: [
      "Commercial grade running treadmills with speed & incline control",
      "Stationary upright endurance cycle trainers",
      "Calisthenic warmup area with non-slip flooring"
    ],
    focusAreas: ["Aerobic Base Building", "Cardio Conditioning", "Pre-workout Warmup", "Stamina Training"],
    imageUrl: "/assets/aistudio/20230612_195408_97a69382.jpg",
    imageAlt: "Commercial motorized treadmill deck and evening training floor at Patil's Fitness Gym in Dharwad",
    objectPosition: "object-[50%_56%]"
  },
  {
    id: "functional-core",
    name: "Core & Functional Bodyweight",
    tagline: "Core stability and athletic mobility",
    description: "Open floor section dedicated to foundational calisthenics, abdominal conditioning, core stabilization, and post-workout mobility.",
    items: [
      "Wide-grip multi-angle pull-up and chinning station",
      "Abdominal decline bench and leg raise parallel bars",
      "High-density floor mats for abdominal work and mobility",
      "Chalk and grip support accessories"
    ],
    focusAreas: ["Abdominal Strength", "Upper Body Pulls", "Spinal Mobility", "Post-lift Stretching"],
    imageUrl: "/assets/aistudio/unnamed__4__27c3cc67.webp",
    imageAlt: "Patil's Fitness Gym members performing dynamic lunges, stretching, and functional floor training on shock-absorbent rubber flooring",
    objectPosition: "object-[52%_38%]"
  }
];

export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    id: "rev-1",
    author: "Verified Member",
    source: "Google",
    rating: 5,
    highlight: "Great workout atmosphere & supportive culture",
    comment: "Excellent gym in Dharwad with a solid workout atmosphere. The trainers and regulars provide genuine support, and the floor is always motivating for serious training.",
    date: "Verified Google Review"
  },
  {
    id: "rev-2",
    author: "Local Fitness Enthusiast",
    source: "Justdial",
    rating: 5,
    highlight: "Spacious facility with wide range of equipment",
    comment: "Well-maintained and spacious gym with all the necessary machines and free weights required for all types of workouts. Clean environment and reliable hours.",
    date: "Verified Listing Review"
  },
  {
    id: "rev-3",
    author: "Dharwad Trainee",
    source: "Google",
    rating: 5,
    highlight: "Knowledgeable guidance and dedicated batches",
    comment: "Good coaching and proper attention to workout posture. Morning batch timings (6:00 AM) make it very convenient to complete workouts before office hours.",
    date: "Verified Google Review"
  },
  {
    id: "rev-4",
    author: "Community Member",
    source: "Google",
    rating: 5,
    highlight: "4.7-star rating earned through consistency",
    comment: "One of the best choices for fitness in the Murgamath area of Dharwad. Honest setup with good equipment and no unnecessary distractions.",
    date: "Verified Google Review"
  }
];

export const HERO_BACKGROUND = {
  image: "/assets/aistudio/1793107146725_08b933f4.png",
  alt: "Patil's Fitness Gym main training floor in Dharwad featuring custom yellow-and-black PATILS cable crossover towers, pec-deck fly station, and cardio line"
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Main Strength & Barbell Deck",
    category: "Strength Floor",
    description: "Heavy-duty lifting platforms and Olympic bar racks built for raw compound lifts and daily training discipline.",
    svgBadge: "BARBELL_ZONE",
    imageUrl: "/assets/aistudio/unnamed__9__4880bdf7.webp",
    equipmentHighlight: "Olympic Barbells & Cast Iron Plates",
    depthSpeed: 0.18,
    objectPosition: "object-[50%_54%]"
  },
  {
    id: "gal-2",
    title: "Commercial Dumbbell Collection",
    category: "Free Weights",
    description: "Tiered free weights section featuring precision dumbbells for unilateral pressing, curls, and shoulder work.",
    svgBadge: "DUMBBELL_TIER",
    imageUrl: "/assets/aistudio/unnamed__3__b7cea3b5.webp",
    equipmentHighlight: "Incremental Hex & Steel Dumbbells",
    depthSpeed: 0.28,
    objectPosition: "object-[50%_72%]"
  },
  {
    id: "gal-3",
    title: "Cable Crossover & Pulldown Complex",
    category: "Cable Mechanics",
    description: "Versatile cable mechanics station supporting triceps pushdowns, face pulls, lat pulldowns, and chest flies.",
    svgBadge: "CABLE_SYSTEM",
    imageUrl: "/assets/aistudio/1793107146725_08b933f4.png",
    equipmentHighlight: "Dual Adjustable Pulley & Lat Tower",
    depthSpeed: 0.14,
    objectPosition: "object-[50%_50%]"
  },
  {
    id: "gal-4",
    title: "Cardio & Conditioning Line",
    category: "Cardio Deck",
    description: "Speed and incline commercial treadmills positioned for warmup drills and cardiovascular stamina workouts.",
    svgBadge: "CARDIO_LINE",
    imageUrl: "/assets/aistudio/20230612_195408_97a69382.jpg",
    equipmentHighlight: "Commercial Treadmills & Cycle Ergometers",
    depthSpeed: 0.24,
    objectPosition: "object-[52%_56%]"
  },
  {
    id: "gal-5",
    title: "Plate-Loaded Chest & Shoulder Press",
    category: "Resistance",
    description: "Biomechanical press apparatus ensuring smooth path of motion for progressive overload with zero joint strain.",
    svgBadge: "PLATE_LOADED",
    imageUrl: "/assets/aistudio/1793107153141_666841f0.png",
    equipmentHighlight: "Converging Incline & Flat Press Mechanics",
    depthSpeed: 0.16,
    objectPosition: "object-[45%_38%]"
  },
  {
    id: "gal-6",
    title: "Core, Calisthenics & Pull-Up Bar",
    category: "Core & Calisthenics",
    description: "Dedicated pull-up and ab stations designed for bodyweight mastery, grip strength, and abdominal endurance.",
    svgBadge: "PULLUP_STATION",
    imageUrl: "/assets/aistudio/unnamed__4__27c3cc67.webp",
    equipmentHighlight: "Multi-Angle Pull-Up Rig & Ab Decline Benches",
    depthSpeed: 0.22,
    objectPosition: "object-[52%_36%]"
  },
  {
    id: "gal-7",
    title: "Complete Diet Guidance & Personalized Plans",
    category: "Nutrition & Diet",
    description: "Get diet guidance and personalized plan recommendations tailored to your fitness goals.",
    svgBadge: "DIET_GUIDANCE",
    imageUrl: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80",
    equipmentHighlight: "Goal-Based Nutrition & Diet Guidance",
    depthSpeed: 0.2,
    objectPosition: "object-center"
  }
];
