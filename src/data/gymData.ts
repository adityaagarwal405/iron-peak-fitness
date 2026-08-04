import { Plan, Trainer, GalleryItem, Testimonial, FAQItem } from '../types';

export const MEMBERSHIP_PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'BASIC PEAK',
    priceMonthly: 49,
    priceAnnual: 39,
    popular: false,
    description: 'Essential access for fitness enthusiasts seeking top-tier machinery and environment.',
    features: [
      '24/7 Access to Iron Peak Main Floor',
      'Full Range of Hammer Strength & Cardio Equipment',
      'Locker Rooms & Keyless Storage',
      '1 Complimentary Personal Trainer Onboarding',
      'Iron Peak Mobile App Workout Tracking',
      'High-Speed Wi-Fi & Charging Lounges'
    ],
    ctaText: 'Start Basic'
  },
  {
    id: 'standard',
    name: 'STANDARD PEAK',
    priceMonthly: 89,
    priceAnnual: 69,
    popular: true,
    description: 'Our most sought-after plan with unlimited group classes and recovery access.',
    features: [
      'Everything in Basic Peak Plan',
      'Unlimited Group HIIT, Boxing & Power Classes',
      'Recovery Spa Access (Infrared Sauna 4x/mo)',
      '2 Complimentary Guest Passes per Month',
      'Monthly InBody Body Composition Scans',
      'Customized Mobile Workout & Nutrition Plan'
    ],
    ctaText: 'Claim Standard Pass'
  },
  {
    id: 'premium',
    name: 'BLACK PEAK VIP',
    priceMonthly: 149,
    priceAnnual: 119,
    popular: false,
    description: 'The ultimate luxury experience with private personal training, spa & meal perks.',
    features: [
      'Unlimited All-Access to All Global Iron Peak Hubs',
      '2 Private 1-on-1 Personal Training Sessions/Mo',
      'Unlimited Infrared Sauna & Cold Plunge Spa',
      'VIP Executive Private Locker & Laundry Service',
      '10% Discount at Iron Peak Protein Bar & Supplements',
      'Priority Booking for High-Demand Classes & Workshops'
    ],
    ctaText: 'Unlock Black VIP'
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: 'marcus-vance',
    name: 'Marcus "The Titan" Vance',
    role: 'Head Strength & Bodybuilding Coach',
    experience: '12+ Years Exp • IFBB Pro',
    specialties: ['Hypertrophy', 'Powerlifting', 'Contest Prep'],
    bio: 'Former national bodybuilding champion specializing in bio-mechanical muscle building and elite physique transformation.',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800&auto=format&fit=crop',
    socials: {
      instagram: '#',
      twitter: '#',
      linkedin: '#'
    }
  },
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    role: 'Head of HIIT & Athletic Conditioning',
    experience: '9 Years Exp • Former Olympic Gymnast',
    specialties: ['Athletic Performance', 'Mobility', 'Metabolic HIIT'],
    bio: 'Combines gymnastics discipline with high-intensity metabolic conditioning to craft lean, resilient, explosive athleticism.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop',
    socials: {
      instagram: '#',
      twitter: '#',
      linkedin: '#'
    }
  },
  {
    id: 'david-chen',
    name: 'David Chen',
    role: 'Biomechanics & Powerlifting Specialist',
    experience: '10 Years Exp • M.Sc. Kinesiology',
    specialties: ['Powerlifting', 'Injury Rehabilitation', 'Form Correction'],
    bio: 'Obsessed with kinetic optimization and structural longevity, helping members build record-breaking strength without injury.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
    socials: {
      instagram: '#',
      twitter: '#',
      linkedin: '#'
    }
  },
  {
    id: 'sophia-al-mansoor',
    name: 'Sophia Al-Mansoor',
    role: 'Executive Wellness & Transformation Lead',
    experience: '8 Years Exp • CISSN Nutritionist',
    specialties: ['Macro Planning', 'Metabolic Health', 'Body Recomposition'],
    bio: 'Specializes in high-stress executive lifestyle overhauls, combining sustainable nutrition protocols with smart strength training.',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=800&auto=format&fit=crop',
    socials: {
      instagram: '#',
      twitter: '#',
      linkedin: '#'
    }
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Main Heavy Lifting Arena',
    category: 'Strength Zone',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop',
    description: 'Custom Olympic lifting platforms, Eleiko power bars, and sound-dampened impact flooring.'
  },
  {
    id: 'g2',
    title: 'Luxury Infrared Sauna Lounge',
    category: 'Recovery Spa',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000&auto=format&fit=crop',
    description: 'Full-spectrum infrared heat therapy designed to accelerate muscle repair and detoxify.'
  },
  {
    id: 'g3',
    title: 'High-Octane Boxing & Functional Turf',
    category: 'Group Classes',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000&auto=format&fit=crop',
    description: '50-meter indoor sprint turf paired with heavy leather punching bags and sled pull tracks.'
  },
  {
    id: 'g4',
    title: 'Technogym Cardio Theatre',
    category: 'Facilities',
    image: 'https://images.unsplash.com/photo-1570829460005-c840387bb1ca?q=80&w=1000&auto=format&fit=crop',
    description: 'Interactive high-definition touchscreens with live virtual trails and biometric heart rate monitoring.'
  },
  {
    id: 'g5',
    title: 'Sub-Zero Cold Plunge Tubs',
    category: 'Recovery Spa',
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?q=80&w=1000&auto=format&fit=crop',
    description: 'Constant 48°F filtered ice baths engineered for rapid metabolic recovery and neural reboot.'
  },
  {
    id: 'g6',
    title: 'Executive Locker & Grooming Suite',
    category: 'Facilities',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop',
    description: 'Rainfall showers, Malin+Goetz amenities, keyless digital lockers, and fresh steam-pressed towels.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Alexander Sterling',
    role: 'Managing Director, Horizon Capital',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    quote: 'Iron Peak completely redefined what a gym experience should be. The 24/7 access fits my intense travel schedule, and Marcus cut 6% body fat off me in 90 days.',
    achievement: '-18 lbs & +22% Deadlift',
    timeframe: '4 Months Member'
  },
  {
    id: 't2',
    name: 'Samantha Ross',
    role: 'Tech Founder & Endurance Athlete',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    quote: 'The Cold Plunge and Infrared Sauna recovery lounge alone is worth the Black Peak membership. My recovery between triathlon sessions has dropped by half.',
    achievement: 'PR Marathon Time',
    timeframe: '1 Year Member'
  },
  {
    id: 't3',
    name: 'Dr. Michael Thorne',
    role: 'Orthopedic Surgeon',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    quote: 'As a surgeon, biomechanics are paramount to me. Coach David Chen’s technical correction healed my lower back issues while adding 40kg to my squat.',
    achievement: 'Full Back Rehab & +90 lbs Lift',
    timeframe: '8 Months Member'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do I claim my 3-day free VIP trial?',
    answer: 'Click any "Free Trial" button on this page, fill out your contact details, and you will instantly receive a digital VIP access pass on your phone. Simply present it at our front desk to begin!'
  },
  {
    id: 'faq-2',
    question: 'Are there any hidden contract lock-ins or cancellation fees?',
    answer: 'No. Iron Peak Fitness operates on complete transparency. All month-to-month memberships can be paused or cancelled at any time with a simple 14-day written notice directly inside our mobile app.'
  },
  {
    id: 'faq-3',
    question: 'What are your operating hours and guest access rules?',
    answer: 'Our doors are open 24 hours a day, 7 days a week, 365 days a year for active members via biometric mobile keypass. Front desk and recovery spa staff are on site from 5:00 AM to 11:00 PM daily.'
  },
  {
    id: 'faq-4',
    question: 'Is private parking provided at the facility?',
    answer: 'Yes! All Iron Peak members enjoy 3 hours of complimentary multi-level secure indoor parking with EV fast-charging stations directly connected to our main entrance.'
  },
  {
    id: 'faq-5',
    question: 'What is included in the InBody Body Composition scan?',
    answer: 'The InBody 770 scan provides a clinical breakdown of your skeletal muscle mass, visceral fat level, total body water balance, and segmental lean analysis to accurately guide your trainer’s program.'
  },
  {
    id: 'faq-6',
    question: 'Can I bring a friend or workout partner with me?',
    answer: 'Standard and Black VIP members receive monthly complimentary guest passes. Additionally, members can buy discounted single-day visitor passes for workout partners anytime.'
  }
];
