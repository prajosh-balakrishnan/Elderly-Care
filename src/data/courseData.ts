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
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrAvsBFfMpJ6PRZ2tWpmRYSN2jdKLKLOBIF7_OYshsFge4jzcC0lKF7_x9zKcGKUeaJbUg-GRpjyM1H-4SwKB3m7unGZECngOIV88Jf9Tfk8vMOHfC37CG1NLVCjVKABLtlmIihLnMmv-sQ8J4ymfv8m91-APy1rpqWOyXCtEwU923krrStUEp8X-vS_Hs8dWYTa9oRgu43P9K_9Z9lwb0kw5d6-Ev51EumZSt7Y8T5Ofw',
  alt: 'A smiling young Indian caregiver walking with an elderly man in a wheelchair along a sunlit garden path at Govardhan EcoVillage',
};

export const STAMINA_IMAGE = {
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrA4bGgTOV_WpGspI2cZnJBUvK9mWD_LOHvYGXCy2ojrS5ESNGra9sa524VH3JpPvTzx2uw4UzPwU4Gqsw-UmmGC9XmrzSNQd_kNL4UrykeZ7XndSe8LgZDq1b2B1mN3liJP8qgY0Vj4g_FETgaN5PYfw0-x2kfPrVzVNm0wzTpJFx6Q9-NeXQsUb6Ur65tCcw2sx9nI5fVzbBUMd5EEutyIK5OdRFyf3rDuUJ0hd8nf4INYFQ',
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
    src: '/images/seva_temple.jpg',
    alt: 'Devotee standing before the carved red sandstone temple tower at Govardhan EcoVillage',
    title: 'Temple seva',
    description:
      'begin the day with mangala-arati, flower garlands and kirtan at the Radha-Vrindavan Bihari temple.',
    fallbackIcon: 'temple_hindu',
    objectPositionClass: 'object-center',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrD87gnE5rPDAt0Y13ZB6O1tXBajDPdX9aMnem2OE_-cPTcwoNNjhfqBCAGTRQnBCZdKKIBaLOR1e0DwfPUCvzuUqWGQU__tBTAf77z7YOTYaIzRj5MxmO87GskfdRsXP8gk4hXH70f4xYsyG8hZiOmcAlDXUztyogxoAH3aJd8iRsal5sqdk-ici51So0nhBXOSENbwQb9GI8ukJxu3oue7HpleQTMkcJ-NoVQ6g_SOxg',
    alt: 'Young Indian student guiding visitors along a green eco-village pathway at Govardhan EcoVillage',
    title: 'Govardhan tour seva',
    description:
      'guide visitors around the sacred replica of Govardhan Hill, the ghats and the eco-projects, and share the pastimes as you walk.',
    fallbackIcon: 'eco',
    objectPositionClass: 'object-top',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCcHzzLNxRWwqVN-mYVSDF_v1uPfDt5wH_AjkfHhtogDcdEbb483bpGt5kMm8MCEElEtvnIqiIpiCnztKP8LQ7FpaiQOSzCQ83iYVYTsExUzwmpGje6gxGIPlI-IGnMxzus4tmeluoTqodjgq8x3HCU8VzpJek8XPNrnWlfJph_nRNK3R-kIdq_cFGWxtOSp4foOBpB_DMcQd7btrmeybN7dI7MxRcQwDoeYwziytVlq-xxPQ',
    alt: 'Smiling young caregiver gently feeding an Indian Gir cow in the goshala',
    title: 'Goshala seva',
    description:
      'feed, brush and care for the cows. It is quietly healing for the caregiver too.',
    fallbackIcon: 'pets',
    objectPositionClass: 'object-center',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrB91SRR_TUhSc2XOrtTfXR6BnyE6Kit79FoTq3wSAoLdnffZaU_VpkMaLQs5Fx5lBEVOqkjvYhQUJcrcoFXUIeY1p1LLHBl8VENm09QEjj8q8QPE7kUUSa0fdT4k3uUvR7YRAsDbC-Z57AmGetQcHIt1CQxVNGjjGrTYaCV2jfV3XwdhEtlooOD-HG3V8oi6Ci6G664tRQ_Gl2bZwKDeuxisqhA_wpJvLkMipNzO_rYXmoX_w',
    alt: 'Smiling Indian volunteers preparing fresh vegetarian prasadam in a clean ashram kitchen',
    title: 'Kitchen seva',
    description:
      'cook and serve prasadam for hundreds, the best training in hygiene, teamwork and love.',
    fallbackIcon: 'restaurant',
    objectPositionClass: 'object-top',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrD06LXKGzheSEfxKJRLosQaIZXx4kcza4-upNEFrTFtyujhZhZc_3MSFP0RguPb-8a5M-UJ9vwX7QMxuMMSSuRljBp6nMtdI7xDqbC4fOk9nkIMLYWPg_rCZGaY90nqUYxpJeNWpG0CuMeg5pueOvngbbBcEJeyXBOfjh1trZjcYa5oHItLsonAwcXLdSJX3Z4YEibYPSy-kPFb1AS1w9mOrDZXrZD7i2XX_fQrjWJKeKq6p0hg',
    alt: 'Young caregiver sharing a warm conversation with an elderly Vaishnava resident on a garden veranda',
    title: 'Varishta Vaishnava seva',
    description:
      'serve senior disciples of Srila Prabhupada and learn from those who have walked the whole road.',
    fallbackIcon: 'elderly',
    objectPositionClass: 'object-top',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDge0w5_1-gcLJ5RvDR5ZmoCHmr8tQyPpzSTiWE-N7qbgRsyGxczAc3AU4ekMFq2sUc0L-0jCiWp3P1u8UYGHK3BuvaRyIMSliux3A2pyn_mC3C4ZzOS650qlInBrUYrjc9DYf7bPOCzWpsPGGL5i45UsX23OhqULYAROWuzptwTLD0Xvni7AuGo6ywpok8JV1XejdacBlrZCjS-G5tusvZD061RCIuoEjbB-wT6VOAR7yT',
    alt: 'Cheerful young student tending to animals in the green Govardhan pet farm sanctuary',
    title: 'Pet farm seva',
    description: 'spend gentle time caring for the animals in the pet farm.',
    fallbackIcon: 'nature',
    objectPositionClass: 'object-top',
  },
];

export const LIFE_CARDS: PhotoCardItem[] = [
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAGf196PAVNZBCXzUYzwBrI3uIuMWIorCM1cMgfd6TJXFWAVN0C054s9_TwzjwvK2EYyO1b3CF_DNZ2Ov_LtA2WrbOt1APqI6nREbx2OzEun0HaCeo-vGt-LxKMfkH39wd0x_9NuAf6Fkncbt-9ngBX87EUotitf5ZqasmMfWfjC-4xnviwnPHLm7u4bknra4DfJDXFJflXf3dX9yziZDB-A3ZRDXcCHmU9l28opY-TSYOhiIcLlh7c_w',
    alt: 'Students bird-watching at sunrise beside a lotus lake with misty hills',
    title: 'Sunrise bird-watching by the lakeside',
    description: 'Quiet mornings beside the lakeside watching birds wake up across the hills.',
    fallbackIcon: 'wb_twilight',
    objectPositionClass: 'object-top',
  },
  {
    src: '/images/life_yoga.jpg',
    alt: 'Community gathered in a sunlit wooden yoga hall looking out over the green Sahyadri mountains at Govardhan EcoVillage',
    title: 'Daily yoga or a workout in the open-air gym',
    description: 'Morning yoga, breathwork, and outdoor strength training in fresh mountain air.',
    fallbackIcon: 'self_improvement',
    objectPositionClass: 'object-center',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrD6W7noqXscOR1zh1UN55cpfgt8Jl_XfFMdx0GUoS7Am-TeJoqmNEJbNwnTvXnCiTN-QCdg_jcAiDqsYeg29284gtIIfM5oEvuMz0Y3p036U0eqh5MHVmqie54OPhcKUIcDRYVhB2_67hrRPTxnWx1FO28rqQYQTzJoTbTIo2i8_PZ8OWqz1jylu6e_AEaKGk9Gb-ra-mgWiEJWuK2KpN5K426zSG57bHETr275is7Xu15Y',
    alt: 'Students playing basketball and pickleball on an outdoor campus court at golden hour',
    title: 'Evening games of basketball and pickleball with fellow students',
    description: 'Energetic friendly matches on campus courts every evening.',
    fallbackIcon: 'sports_basketball',
    objectPositionClass: 'object-top',
  },
  {
    src: '/images/life_community.jpg',
    alt: 'Smiling students and community members gathered together in front of the green Sahyadri hills at Govardhan EcoVillage',
    title: 'Kirtan evenings and prasadam with the community',
    description: 'Joyful kirtan, warm fellowship, and shared prasadam with the EcoVillage family.',
    fallbackIcon: 'music_note',
    objectPositionClass: 'object-top',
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
