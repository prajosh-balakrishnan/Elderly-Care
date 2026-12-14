export interface QuickFactItem {
  icon: string;
  iconColorClass: string;
  title: string;
  description: string;
  colSpanClass?: string;
}

export interface WhySevaCard {
  icon: string;
  iconColorClass: string;
  title: string;
  description: string;
}

export interface CurriculumItem {
  icon: string;
  iconColorClass: string;
  title: string;
  description: string;
  colSpanClass?: string;
}

export interface PhotoCardItem {
  src: string;
  alt: string;
  title: string;
  description: string;
  fallbackIcon: string;
  objectPositionClass?: string;
}

export interface CareerStep {
  step: number;
  title: string;
  badgeClass: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_seva_caregiver_1797244000041.jpg',
  alt: 'A smiling young Indian caregiver walking with an elderly man in a wheelchair along a sunlit garden path at Govardhan EcoVillage',
};

export const STAMINA_IMAGE = {
  src: '/src/assets/images/stamina_sahyadri_trek_1797244002513.jpg',
  alt: 'Smiling young Indian students hiking along a green Sahyadri mountain ridge overlooking a lake',
};

export const QUICK_FACTS: QuickFactItem[] = [
  {
    icon: 'calendar_month',
    iconColorClass: 'text-secondary',
    title: 'Starts 6 January 2027',
    description: '2 months full-time (6 hrs/day) or 3 months part-time (3 hrs/day)',
  },
  {
    icon: 'school',
    iconColorClass: 'text-tertiary',
    title: 'Certified course',
    description: 'HMCGSSC / NSDC Elderly Caretaker qualification (DWC/Q0801)',
  },
  {
    icon: 'local_hospital',
    iconColorClass: 'text-secondary',
    title: 'Optional',
    description: '1 month of hospital-based training',
  },
  {
    icon: 'payments',
    iconColorClass: 'text-tertiary',
    title: 'Course fee ₹20,000',
    description: 'scholarships and instalment payments available for deserving students',
  },
  {
    icon: 'temple_hindu',
    iconColorClass: 'text-secondary',
    title: 'Residential',
    description: 'prasadam and accommodation on campus',
    colSpanClass: 'sm:col-span-2 lg:col-span-1',
  },
];

export const WHY_SEVA_CARDS: WhySevaCard[] = [
  {
    icon: 'volunteer_activism',
    iconColorClass: 'text-secondary',
    title: 'A family, not an institution',
    description: 'shared prasadam, shared kirtan, shared japa.',
  },
  {
    icon: 'workspace_premium',
    iconColorClass: 'text-tertiary',
    title: 'Divinity · Dignity · Design',
    description: 'Krishna at the centre, every elder honoured as an eternal soul.',
  },
  {
    icon: 'favorite',
    iconColorClass: 'text-secondary',
    title: 'The blessings you earn',
    description: 'hands that have prayed for sixty years will bless you.',
  },
];

export const THEORY_CLASSES: CurriculumItem[] = [
  {
    icon: 'psychology',
    iconColorClass: 'text-secondary',
    title: 'The Ageing Body, Simply Explained',
    description:
      'how the heart, joints, memory and skin change with age, taught through real case stories.',
  },
  {
    icon: 'monitor_heart',
    iconColorClass: 'text-tertiary',
    title: 'Vitals Detective',
    description:
      'read pulse, BP, temperature and oxygen levels, and spot early warning signs before they become emergencies.',
  },
  {
    icon: 'restaurant',
    iconColorClass: 'text-secondary',
    title: 'Food as Medicine',
    description:
      'plan healthy, easy-to-digest sattvic meals for diabetic, cardiac and soft-diet needs.',
  },
  {
    icon: 'medication',
    iconColorClass: 'text-tertiary',
    title: 'Medicines Made Safe',
    description: 'give prescribed medicines correctly and keep a simple medication log.',
  },
  {
    icon: 'neurology',
    iconColorClass: 'text-secondary',
    title: 'Mind and Memory Care',
    description:
      'understand dementia, loneliness and grief, and learn to calm, reassure and connect.',
  },
  {
    icon: 'forum',
    iconColorClass: 'text-tertiary',
    title: 'Character and Conscience',
    description:
      'communication, patience, grooming and the inner values that make a caregiver trustworthy.',
  },
];

export const PRACTICAL_LABS: CurriculumItem[] = [
  {
    icon: 'spa',
    iconColorClass: 'text-secondary',
    title: 'Bathing, Grooming and Dignity Lab',
    description: 'bed baths, hair, nail and skin care, and dressing, all with privacy and respect.',
  },
  {
    icon: 'accessible',
    iconColorClass: 'text-tertiary',
    title: 'Safe Moves Workshop',
    description: 'wheelchair handling, bed-to-chair transfers, walking support and fall prevention.',
  },
  {
    icon: 'clean_hands',
    iconColorClass: 'text-secondary',
    title: 'Toileting and Hygiene Care',
    description: 'handled matter-of-factly and with compassion.',
  },
  {
    icon: 'soup_kitchen',
    iconColorClass: 'text-tertiary',
    title: 'Healthy Kitchen Practicals',
    description: 'cook and serve a nourishing meal the elder will enjoy.',
  },
  {
    icon: 'home',
    iconColorClass: 'text-secondary',
    title: 'Home Management',
    description:
      'professional cleaning, laundry, safe use of washing machine, vacuum, AC and TV, and wardrobe and room arrangement.',
  },
  {
    icon: 'self_improvement',
    iconColorClass: 'text-tertiary',
    title: 'Gentle Movement',
    description: 'chair yoga, breathing and free-hand exercises to lead with seniors.',
  },
  {
    icon: 'medical_services',
    iconColorClass: 'text-secondary',
    title: 'Emergency Ready',
    description: 'basic first aid and what to do in the first five minutes.',
    colSpanClass: 'sm:col-span-2 lg:col-span-1',
  },
];

export const SEVA_CARDS: PhotoCardItem[] = [
  {
    src: '/src/assets/images/seva_temple_courtyard_1797244000302.jpg',
    alt: 'Sunlit stone temple courtyard with marigold garlands at Govardhan EcoVillage',
    title: 'Setting Morning intention',
    description:
      'Begin the day practicing mindfulness, meditation, mantra chanting, yoga or brisk walking.',
    fallbackIcon: 'temple_hindu',
    objectPositionClass: 'object-center',
  },
  {
    src: '/src/assets/images/seva_evening_reflection_1797246409013.jpg',
    alt: 'Young Indian students holding glowing Yamuna Aarthi lamps beside a carved sandstone river ghat pavilion at dusk',
    title: 'Evening reflection',
    description:
      "Participate in the Yamuna Aarthi. Share prasad together, reflect, and share individual perspectives on the day's learnings from the course and the spiritual sessions.",
    fallbackIcon: 'eco',
    objectPositionClass: 'object-center',
  },
  {
    src: '/src/assets/images/seva_goshala_cow_1797244001694.jpg',
    alt: 'Smiling young caregiver gently feeding an Indian Gir cow in the goshala',
    title: 'Goshala seva',
    description:
      'feed, brush and care for the cows. It is quietly healing for the caregiver too.',
    fallbackIcon: 'pets',
    objectPositionClass: 'object-top',
  },
  {
    src: '/src/assets/images/seva_kitchen_ishwad_1797246723701.jpg',
    alt: 'Smiling Indian volunteers wearing white ISHWAD Culinary Institute aprons preparing fresh vegetarian prasadam in a clean ashram kitchen',
    title: 'Kitchen seva',
    description:
      'cook and serve prasadam for hundreds, the best training in hygiene, teamwork and love.',
    fallbackIcon: 'restaurant',
    objectPositionClass: 'object-top',
  },
  {
    src: '/src/assets/images/seva_vaishnava_veranda_1797244002502.jpg',
    alt: 'Young caregiver sharing a warm conversation with an elderly Vaishnava resident on a garden veranda',
    title: 'Varishta Vaishnava seva',
    description:
      'serve senior disciples of Srila Prabhupada and learn from those who have walked the whole road.',
    fallbackIcon: 'elderly',
    objectPositionClass: 'object-top',
  },
  {
    src: '/src/assets/images/seva_pet_farm_1797246409236.jpg',
    alt: 'Cheerful young student gently feeding rescued goats and white rabbits on the green grass at an eco-farm sanctuary',
    title: 'Pet farm seva',
    description: 'spend gentle time caring for the animals in the pet farm.',
    fallbackIcon: 'nature',
    objectPositionClass: 'object-center',
  },
];

export const LIFE_CARDS: PhotoCardItem[] = [
  {
    src: '/src/assets/images/life_sunrise_birdwatching_1797246409468.jpg',
    alt: 'Indian students bird-watching with binoculars at sunrise beside a lotus lake framed by misty Sahyadri hills',
    title: 'Sunrise bird-watching by the lakeside',
    description: 'Quiet mornings beside the lakeside watching birds wake up across the hills.',
    fallbackIcon: 'wb_twilight',
    objectPositionClass: 'object-center',
  },
  {
    src: '/src/assets/images/life_yoga_garden_1797246408780.jpg',
    alt: 'Young Indian students practicing morning yoga on green grass under spreading banyan trees',
    title: 'Daily yoga or a workout in the open-air gym',
    description: 'Morning yoga, breathwork, and outdoor strength training in fresh mountain air.',
    fallbackIcon: 'self_improvement',
    objectPositionClass: 'object-center',
  },
  {
    src: '/src/assets/images/life_campus_sports_1797246407655.jpg',
    alt: 'Joyful Indian students playing basketball on an outdoor campus court at sunset with Sahyadri hills behind',
    title: 'Evening games of basketball and pickleball with fellow students',
    description: 'Energetic friendly matches on campus courts every evening.',
    fallbackIcon: 'sports_basketball',
    objectPositionClass: 'object-center',
  },
  {
    src: '/assets/aistudio/The_Caregiver_group_3f458bf4.jpeg',
    alt: 'Caregivers in uniform seated and standing together with senior Vaishnavas in a warm community hall',
    title: 'Kirtan evenings and prasadam with the community',
    description: 'Joyful kirtan, warm fellowship, and shared prasadam with the EcoVillage family.',
    fallbackIcon: 'music_note',
    objectPositionClass: 'object-center',
  },
];

export const CAREER_STEPS: CareerStep[] = [
  { step: 1, title: 'Senior Caregiver', badgeClass: 'bg-secondary text-on-secondary' },
  { step: 2, title: 'Team Leader', badgeClass: 'bg-tertiary text-on-tertiary' },
  { step: 3, title: 'Care Coordinator', badgeClass: 'bg-tertiary text-on-tertiary' },
  { step: 4, title: 'Trainer', badgeClass: 'bg-primary text-on-primary' },
];

export const ELIGIBILITY_ITEMS: { label: string; detail: string }[] = [
  { label: 'Age:', detail: '18 years and above (no upper limit)' },
  { label: 'Education:', detail: 'Minimum Class 5 with relevant experience.' },
  { label: 'Language:', detail: 'basic Hindi or English' },
  { label: 'Devotion:', detail: 'Open to all, with interest in or knowledge of Krishna consciousness' },
];

export const EDUCATION_OPTIONS: string[] = [
  'Class 5–7 Pass',
  'Class 8–10 Pass',
  'Class 12 Pass',
  'Graduate / Diploma',
  'Other',
];
