import logoImg from '../assets/images/logo.jpg';
import heroDoctorImg from '../assets/images/hero-doctor.jpg';
import doctorJdpImg from '../assets/images/doctor-jdp.jpg';
import clinicReceptionImg from '../assets/images/clinic-reception.jpg';
import clinicWaitingImg from '../assets/images/clinic-waiting.jpg';
import clinicOfficeImg from '../assets/images/clinic-office.jpg';
import laserDuettoImg from '../assets/images/laser-duetto.jpg';
import laserCo2HydraImg from '../assets/images/laser-co2-hydra.jpg';
import treatmentRoomImg from '../assets/images/treatment-room.jpg';
import facialCareImg from '../assets/images/facial-care.jpg';
import hairPrpImg from '../assets/images/hair-prp.jpg';

export type Language = 'fr' | 'ar';

export interface LocalizedText {
  fr: string;
  ar: string;
}

export interface DaySchedule {
  open: string | null;
  close: string | null;
}

export interface ServiceItem {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  benefits: { fr: string[]; ar: string[] };
  image: string;
  imageAlt: LocalizedText;
}

export interface ClinicalCaseItem {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  protocol: LocalizedText;
  outcome: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

export interface ReviewItem {
  id: string;
  author: string;
  initials: string;
  date: LocalizedText;
  rating: number;
  tag: 'humaine' | 'confiance' | 'gentillesse';
  treatment: LocalizedText;
  quote: LocalizedText;
}

export const LOGO_CONFIG = {
  src: logoImg,
  alt: 'Logo Cabinet de Dermatologie Dr Hanane Darghal',
  monogram: 'HD',
  fallbackText: 'Dr. Darghal',
};

export const IMAGES = {
  heroDoctor: heroDoctorImg,
  doctorJdp: doctorJdpImg,
  clinicReception: clinicReceptionImg,
  clinicWaiting: clinicWaitingImg,
  clinicOffice: clinicOfficeImg,
  treatmentRoom: treatmentRoomImg,
};

export const PRACTICE = {
  doctorName: {
    fr: 'Dr. Hanane Darghal',
    ar: 'د. حنان درغال',
  },
  clinicName: {
    fr: 'Cabinet de Dermatologie Dr. Hanane Darghal',
    ar: 'عيادة الأمراض الجلدية د. حنان درغال',
  },
  specialtyShort: {
    fr: 'Dermatologie · Lasers · Esthétique',
    ar: 'طب الجلد · الليزر · التجميل الطبي',
  },
  phoneDisplay: '05 37 72 64 60',
  phoneHref: 'tel:+212537726460',
  mobileDisplay: '06 39 54 17 16',
  mobileHref: 'tel:+212639541716',
  whatsappNumber: '212639541716',
  email: 'contact@drhananedarghal.ma',
  instagramUrl: 'https://www.instagram.com/dermato.drhananedarghal/',
  instagramHandle: '@dermato.drhananedarghal',
  address: {
    fr: 'Place Chili, 01, Résidence Le Piétri, 2ème Étage, Plateaux 7, Angle Rue Tobrouk & Rue Benzart, Hassan, Rabat 10020',
    ar: 'ساحة تشيلي، 01، إقامة لو بيتري، الطابق الثاني، مكتب 7، زاوية زنقة طبرق وبنزرت، حسان، الرباط 10020',
  },
  shortLocation: {
    fr: 'Hassan, Rabat',
    ar: 'حسان، الرباط',
  },
  plusCode: '2588+HX Rabat',
  mapUrl:
    'https://www.google.com/maps/place/Cabinet+de+Dermatologie+Dr+Hanane+DARGHAL/@34.0165037,-6.8353956,17z/data=!3m1!4b1!4m6!3m5!1s0xda76b32f799c247:0xc6eb2590a0d3279c!8m2!3d34.0164993!4d-6.8328207!16s%2Fg%2F11n9dq1199',
  mapEmbedUrl: 'https://maps.google.com/maps?q=34.0164993,-6.8328207&z=16&output=embed',
  stampTextLtr: '• DR. HANANE DARGHAL • DERMATOLOGIE • RABAT ',
  stampTextRtl: '• د. حنان درغال • طب الجلد والليزر • الرباط ',
  rating: '5.0',
  reviewCount: 63,
  workingHours: {
    0: { open: null, close: null }, // Dimanche / Sunday closed
    1: { open: '09:00', close: '18:30' },
    2: { open: '09:00', close: '18:30' },
    3: { open: '09:00', close: '18:30' },
    4: { open: '09:00', close: '18:30' },
    5: { open: '09:00', close: '18:30' },
    6: { open: '09:00', close: '14:00' },
  } as Record<number, DaySchedule>,
};

export const MARQUEE_ITEMS = {
  fr: [
    'Dr. Hanane Darghal',
    '5.0 ★ (63 Avis Vérifiés)',
    'Dermatologie Médico-Chirurgicale',
    'Dermatologie Pédiatrique',
    'Laser Duetto MT EVO',
    'Laser CO2 Fractionné Edge ONE',
    'Médecine Esthétique',
    'Hassan · Rabat',
  ],
  ar: [
    'د. حنان درغال',
    'تقييم 5.0 ★ (63 رأي موثق)',
    'طب وجراحة الأمراض الجلدية',
    'طب جلد الأطفال',
    'ليزر Duetto MT EVO',
    'ليزر CO2 الجزئي Edge ONE',
    'الطب التجميلي',
    'حسان · الرباط',
  ],
};

export const DOCTOR_KEYWORDS = {
  fr: [
    'Dermatologie médicale',
    'Dermatologie pédiatrique',
    'Lasers médicaux',
    'Médecine esthétique',
    'Chute de cheveux & PRP',
    'Soin visage médical',
    'Pathologies des ongles',
    'Chirurgie dermatologique',
  ],
  ar: [
    'طب الجلد الطبي',
    'طب جلد الأطفال',
    'الليزر الطبي',
    'الطب التجميلي',
    'تساقط الشعر و PRP',
    'العناية الطبية بالوجه',
    'أمراض الأظافر',
    'الجراحة الجلدية',
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'dermatologie-medicale',
    title: {
      fr: 'Dermatologie Médicale & Pédiatrique',
      ar: 'طب الجلد الطبي وطب جلد الأطفال',
    },
    category: {
      fr: 'Clinique & Diagnostic',
      ar: 'التشخيص والعلاج السريري',
    },
    description: {
      fr: 'Diagnostic précis et prise en charge des affections de la peau, des cheveux et des ongles chez l’adulte et l’enfant, de l’acné et eczéma aux pathologies complexes.',
      ar: 'تشخيص دقيق وعلاج أمراض الجلد والشعر والأظافر لدى البالغين والأطفال، من حب الشباب والأكزيما إلى الحالات الجلدية المعقدة.',
    },
    benefits: {
      fr: [
        'Prise en charge de l’acné, rosacée et allergies cutanées',
        'Dermatoscopie numérique et suivi des grains de beauté',
        'Dermatologie pédiatrique douce et rassurante',
      ],
      ar: [
        'علاج حب الشباب والوردية والحساسية الجلدية',
        'فحص الشامات بالمنظار الجلدي الدقيق',
        'رعاية لطيفة ومطمئنة لأمراض جلد الأطفال',
      ],
    },
    image: treatmentRoomImg,
    imageAlt: {
      fr: 'Salle de consultation et de soins dermatologiques du Dr. Hanane Darghal',
      ar: 'قاعة الفحص والعلاج الجلدي في عيادة الدكتورة حنان درغال',
    },
  },
  {
    id: 'laser-duetto-evo',
    title: {
      fr: 'Laser Duetto MT EVO (Alexandrite & Nd:YAG)',
      ar: 'ليزر Duetto MT EVO (ألكسندريت و Nd:YAG)',
    },
    category: {
      fr: 'Lasers Médicaux',
      ar: 'الليزر الطبي المتطور',
    },
    description: {
      fr: 'Technologie Quanta Mixed Technology combinant Alexandrite et Nd:YAG avec refroidissement Cryo intégré pour tous les phototypes, en toute sécurité.',
      ar: 'تقنية Quanta المختلطة التي تجمع بين ألكسندريت و Nd:YAG مع نظام التبريد Cryo المدمج لمختلف أنواع البشرة بأمان تام.',
    },
    benefits: {
      fr: [
        'Épilation laser médicale adaptée aux peaux claires à mates',
        'Traitement des lésions vasculaires et rougeurs diffuses',
        'Confort optimal grâce au système de refroidissement Cryo',
      ],
      ar: [
        'إزالة الشعر بالليزر الطبي لجميع درجات البشرة',
        'علاج الشعيرات الدموية والاحمرار الجلدي',
        'راحة فائقة بفضل نظام التبريد المدمج',
      ],
    },
    image: laserDuettoImg,
    imageAlt: {
      fr: 'Appareil laser médical Quanta System Duetto MT EVO au cabinet',
      ar: 'جهاز الليزر الطبي Quanta System Duetto MT EVO بالعيادة',
    },
  },
  {
    id: 'laser-co2-edge-one',
    title: {
      fr: 'Laser CO2 Fractionné Jeisys Edge ONE',
      ar: 'ليزر CO2 الجزئي Jeisys Edge ONE',
    },
    category: {
      fr: 'Resurfaçage & Cicatrices',
      ar: 'تجديد البشرة وعلاج الندبات',
    },
    description: {
      fr: 'Traitement de haute précision pour le relissage cutané, l’atténuation des cicatrices d’acné, des vergetures et le rajeunissement du derme.',
      ar: 'علاج عالي الدقة لتجديد سطح البشرة، وتخفيف ندبات حب الشباب وعلامات التمدد، وتحفيز الكولاجين.',
    },
    benefits: {
      fr: [
        'Réduction visible des cicatrices d’acné et irrégularités',
        'Amélioration de la texture, des pores et du teint',
        'Protocoles personnalisés avec récupération maîtrisée',
      ],
      ar: [
        'تخفيف واضح لندبات حب الشباب وعدم تجانس البشرة',
        'تحسين ملمس البشرة وتقليص المسام وتوحيد اللون',
        'بروتوكولات مخصصة بفترة تعافٍ مدروسة',
      ],
    },
    image: laserCo2HydraImg,
    imageAlt: {
      fr: 'Laser CO2 fractionné Jeisys Edge ONE et système Hydra Beauty au cabinet',
      ar: 'جهاز الليزر الجزئي Jeisys Edge ONE وجهاز Hydra Beauty بالعيادة',
    },
  },
  {
    id: 'medecine-esthetique',
    title: {
      fr: 'Médecine Esthétique & Injections',
      ar: 'الطب التجميلي والحقن الطبية',
    },
    category: {
      fr: 'Esthétique Médicale',
      ar: 'التجميل الطبي الطبيعي',
    },
    description: {
      fr: 'Soins esthétiques sur mesure respectant l’harmonie et l’expression naturelle du visage : toxine botulique, acide hyaluronique et skinboosters.',
      ar: 'علاجات تجميلية مدروسة تحافظ على تناسق الوجه وتعبيره الطبيعي: البوتوكس، حمض الهيالورونيك، ومعززات النضارة.',
    },
    benefits: {
      fr: [
        'Correction douce des rides d’expression et volumes',
        'Hydratation profonde par skinboosters et mésothérapie',
        'Approche médicale sécurisée et résultats naturels',
      ],
      ar: [
        'تخفيف لطيف للتجاعيد التعبيرية واستعادة الامتلاء',
        'ترطيب عميق عبر معززات النضارة والميزوثيرابي',
        'مقاربة طبية آمنة بنتائج طبيعية متوازنة',
      ],
    },
    image: clinicOfficeImg,
    imageAlt: {
      fr: 'Bureau de consultation du Dr. Hanane Darghal avec certifications médicales',
      ar: 'مكتب استشارة الدكتورة حنان درغال مع الشهادات الطبية المعتمدة',
    },
  },
  {
    id: 'chute-cheveux-prp',
    title: {
      fr: 'Chute de Cheveux & Thérapie PRP',
      ar: 'علاج تساقط الشعر وتقنية البلازما PRP',
    },
    category: {
      fr: 'Trichologie',
      ar: 'صحة الشعر وفروة الرأس',
    },
    description: {
      fr: 'Bilan complet du cuir chevelu et traitements ciblés contre l’alopécie et l’effluvium : PRP (Plasma Riche en Plaquettes) et mésothérapie capillaire.',
      ar: 'تقييم شامل لفروة الرأس وعلاجات موجهة لتساقط الشعر والصلع المبكر: البلازما الغنية بالصفائح الدموية والميزوثيرابي.',
    },
    benefits: {
      fr: [
        'Centrifugeuse médicale dédiée pour PRP autologue stérile',
        'Stimulation de la densité et de la repousse folliculaire',
        'Suivi médical adapté aux alopécies féminines et masculines',
      ],
      ar: [
        'جهاز طرد مركزي طبي مخصص لتحضير البلازما المعقمة',
        'تحفيز كثافة الشعر وتنشيط البصيلات',
        'متابعة طبية مخصصة لتساقط الشعر لدى النساء والرجال',
      ],
    },
    image: hairPrpImg,
    imageAlt: {
      fr: 'Soin capillaire médical par injection PRP et mésothérapie du cuir chevelu',
      ar: 'علاج طبي لفروة الرأس بالبلازما والميزوثيرابي',
    },
  },
  {
    id: 'soin-visage-medical',
    title: {
      fr: 'Soins du Visage Médicaux & Hydra Beauty',
      ar: 'العناية الطبية بالوجه وجلسات Hydra Beauty',
    },
    category: {
      fr: 'Éclat & Prévention',
      ar: 'النضارة والوقاية',
    },
    description: {
      fr: 'Nettoyage dermatologique en profondeur, exfoliation contrôlée et peelings médicaux pour restaurer l’éclat du teint et réguler l’excès de sébum.',
      ar: 'تنظيف طبي عميق للبشرة وتقشير لطيف لتجديد الخلايا واستعادة إشراقة الوجه وتنظيم الإفرازات الدهنية.',
    },
    benefits: {
      fr: [
        'Hydra Beauty QH Skin System pour désincruster et hydrater',
        'Peelings dermatologiques adaptés aux taches et mélasma',
        'Routines dermo-cosmétiques personnalisées',
      ],
      ar: [
        'جلسات Hydra Beauty لتنقية المسام وترطيب البشرة',
        'تقشير طبي مخصص لعلاج التصبغات والكلف',
        'روتين عناية جلدي مصمم حسب نوع بشرتكم',
      ],
    },
    image: facialCareImg,
    imageAlt: {
      fr: 'Soin médical du visage et protocole d’éclat cutané au cabinet',
      ar: 'جلسة عناية طبية بالوجه وتنقية البشرة بالعيادة',
    },
  },
];

export const CLINICAL_CASES: ClinicalCaseItem[] = [
  {
    id: 'case-laser-epilation',
    title: {
      fr: 'Épilation Laser Médicale Multi-Phototypes',
      ar: 'إزالة الشعر بالليزر الطبي لمختلف درجات البشرة',
    },
    category: {
      fr: 'Duetto MT EVO',
      ar: 'ليزر Duetto MT EVO',
    },
    protocol: {
      fr: 'Technologie mixte Alexandrite + Nd:YAG avec refroidissement Cryo',
      ar: 'تقنية مزدوجة ألكسندريت و Nd:YAG مع التبريد المستمر',
    },
    outcome: {
      fr: 'Réduction durable de la pilosité dès les premières séances avec confort thermique optimal.',
      ar: 'تقليص مستدام للشعر من الجلسات الأولى مع أمان وراحة للبشرة الحساسة.',
    },
    image: laserDuettoImg,
    imageAlt: {
      fr: 'Laser Duetto MT EVO utilisé pour l’épilation médicale',
      ar: 'جهاز Duetto MT EVO لإزالة الشعر بالليزر',
    },
  },
  {
    id: 'case-cicatrices-acne',
    title: {
      fr: 'Correction des Cicatrices d’Acné & Grain de Peau',
      ar: 'علاج ندبات حب الشباب وتوحيد ملمس البشرة',
    },
    category: {
      fr: 'Laser CO2 Edge ONE',
      ar: 'ليزر CO2 الجزئي',
    },
    protocol: {
      fr: 'Séances espacées de laser CO2 fractionné + soins réparateurs ciblés',
      ar: 'جلسات ليزر CO2 الجزئي مع بروتوكول ترميم البشرة',
    },
    outcome: {
      fr: 'Lissage progressif des cicatrices atrophiques et affinement visible des pores.',
      ar: 'تنعيم تدريجي للندبات وتحسن ملحوظ في نعومة البشرة وتجانسها.',
    },
    image: laserCo2HydraImg,
    imageAlt: {
      fr: 'Plateforme laser CO2 Jeisys Edge ONE au cabinet',
      ar: 'جهاز الليزر الجزئي Jeisys Edge ONE بالعيادة',
    },
  },
  {
    id: 'case-alopecie-prp',
    title: {
      fr: 'Protocole Densité Capillaire & Chute de Cheveux',
      ar: 'بروتوكول تكثيف الشعر وعلاج التساقط',
    },
    category: {
      fr: 'Trichologie & PRP',
      ar: 'علاج الشعر و PRP',
    },
    protocol: {
      fr: 'Bilan trichologique, micro-injections PRP autologue et suivi médical',
      ar: 'تشخيص فروة الرأس وحقن البلازما الغنية بالصفائح ومتابعة طبية',
    },
    outcome: {
      fr: 'Freinage net de la chute saisonnière ou androgénétique et repousse renforcée.',
      ar: 'تراجع واضح في تساقط الشعر وتحفيز نمو بصيلات أقوى وأكثر كثافة.',
    },
    image: hairPrpImg,
    imageAlt: {
      fr: 'Protocole de soin capillaire PRP au cabinet',
      ar: 'جلسة حقن البلازما لتقوية الشعر',
    },
  },
  {
    id: 'case-eclat-hydrabeauty',
    title: {
      fr: 'Éclat du Teint, Pores Dilatés & Prévention',
      ar: 'نضارة الوجه وتنقية المسام والوقاية',
    },
    category: {
      fr: 'Hydra Beauty & Peeling',
      ar: 'تنظيف طبي وتقشير لطيف',
    },
    protocol: {
      fr: 'Soin Hydra Beauty QH Skin System associé à une photoprotection adaptée',
      ar: 'جلسة Hydra Beauty مع برنامج عناية يومي وواقي شمس مناسب',
    },
    outcome: {
      fr: 'Teint unifié, peau réhydratée en profondeur et réduction des imperfections.',
      ar: 'بشرة صافية ومشرقة مع ترطيب عميق وتقليص الرؤوس السوداء.',
    },
    image: facialCareImg,
    imageAlt: {
      fr: 'Soin visage médical Hydra Beauty',
      ar: 'عناية طبية متقدمة بالوجه',
    },
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-ouissal',
    author: 'Ouissal Ka',
    initials: 'OK',
    date: { fr: 'Il y a 2 semaines', ar: 'منذ أسبوعين' },
    rating: 5,
    tag: 'confiance',
    treatment: { fr: 'Consultation & Soins', ar: 'استشارة وعناية جلدية' },
    quote: {
      fr: 'Je suis très satisfaite de mon expérience avec la Dr Hanane Darghal. Une dermatologue professionnelle, accueillante et à l’écoute, qui inspire confiance dès le premier contact. Le cabinet est propre, moderne et dispose d’équipements de qualité. Une prise en charge sérieuse et rassurante. Je recommande vivement.',
      ar: 'أنا راضية جداً عن تجربتي مع الدكتورة حنان درغال. طبيبة جلدية محترفة ومرحبة ومستمعة، تبعث على الثقة منذ اللقاء الأول. العيادة نظيفة وعصرية وتتوفر على تجهيزات عالية الجودة. رعاية جادة ومطمئنة. أنصح بها بشدة.',
    },
  },
  {
    id: 'rev-salma',
    author: 'Salma Haouch',
    initials: 'SH',
    date: { fr: 'Il y a 6 jours', ar: 'منذ 6 أيام' },
    rating: 5,
    tag: 'humaine',
    treatment: { fr: 'Consultation Dermatologique', ar: 'استشارة الأمراض الجلدية' },
    quote: {
      fr: 'Une consultation vraiment à la hauteur de mes attentes ! Dr Hanane est une dermatologue très à l’écoute, douce, bienveillante et surtout très humaine. Elle prend le temps d’écouter, d’expliquer et de mettre à l’aise ses patients.',
      ar: 'استشارة كانت حقاً في مستوى تطلعاتي! الدكتورة حنان طبيبة مستمعة، لطيفة، عطوفة وقبل كل شيء إنسانة بكل معنى الكلمة. تأخذ وقتها للاستماع والشرح وإراحة مرضاها.',
    },
  },
  {
    id: 'rev-ghita',
    author: 'ghita 7798',
    initials: 'GH',
    date: { fr: 'Il y a 2 semaines', ar: 'منذ أسبوعين' },
    rating: 5,
    tag: 'gentillesse',
    treatment: { fr: 'Suivi Dermatologique (6+ mois)', ar: 'متابعة جلدية (+6 أشهر)' },
    quote: {
      fr: 'L’une des meilleures dermatologues à Rabat ! Je la consulte depuis plus de six mois et elle m’a énormément aidée pour mes problèmes de peau. Elle est très attentive, prend le temps d’écouter ses patients et place véritablement leur santé au premier plan. Vivement recommandée !',
      ar: 'من أفضل طبيبات الجلد في الرباط! أتابع معها منذ أكثر من ستة أشهر وقد ساعدتني كثيراً في علاج مشاكل بشرتي. إنها منتبهة جداً، وتخصص وقتاً للاستماع لمرضاها وتضع صحتهم في المقام الأول. أنصح بها بشدة!',
    },
  },
];

export const STATS = [
  {
    id: 'rating',
    value: 5.0,
    decimals: 1,
    suffix: ' ★',
    label: { fr: 'Note Moyenne Google', ar: 'التقييم على جوجل' },
  },
  {
    id: 'reviews',
    value: 63,
    decimals: 0,
    suffix: '+',
    label: { fr: 'Avis Patients Vérifiés', ar: 'رأي مريض موثق' },
  },
  {
    id: 'poles',
    value: 4,
    decimals: 0,
    suffix: '',
    label: { fr: 'Pôles d’Expertise', ar: 'أقطاب تخصص دقيقة' },
  },
];
