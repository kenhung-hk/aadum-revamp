export const siteConfig = {
  shortName: "AADUM",
  fullName: "The Asian Academy of Diagnostic Ultrasound & Musculoskeletal Disorders",
  chineseName: "亞洲超聲波造影及肌骼痛症研究中心",
  tagline: "Setting the Gold Standard in Musculoskeletal Ultrasound Education & Clinical Care",
  domain: "https://aadum.co",
  phone: "+852 9639 5826",
  phoneHref: "tel:+85296395826",
  whatsappHref:
    "https://wa.me/85296395826?text=Hello%20AADUM%2C%20I%20would%20like%20to%20enquire%20about%20MSK%20Ultrasound%20courses%20and%20upcoming%20cohorts.",
  instagramHref: "https://www.instagram.com/mskusg/",
  instagramHandle: "@mskusg",
  drAlexInstagramHref: "https://www.instagram.com/dr.alexchan_hk/",
  drAlexInstagramHandle: "@dr.alexchan_hk",
  clinicHref: "https://physioalex.com/",
  clinicName: "Dr Cure Musculoskeletal Pain & Sports Injury Physiotherapy Centre",
  clinicChineseName: "醫理博士肌骼痛症及運動創傷物理治療中心",
  officeAddress:
    "Rm 509, 5/F, China Insurance Group Building, 141 Des Voeux Road Central, Central, Hong Kong",
  officeMapsHref:
    "https://www.google.com/maps/search/?api=1&query=China+Insurance+Group+Building+141+Des+Voeux+Road+Central+Hong+Kong",
  trainingVenueName: "Pacific Medical Systems Limited",
  trainingVenueAddress:
    "Unit A1, 11/F, Roxy Industrial Centre, 58-66 Tai Lin Pai Road, Kwai Chung, New Territories, Hong Kong",
  trainingVenueMapsHref:
    "https://www.google.com/maps/search/?api=1&query=Roxy+Industrial+Centre+58-66+Tai+Lin+Pai+Road+Kwai+Chung+Hong+Kong",
};

export const stats = [
  { value: "104+", label: "Workshops & Symposia", detail: "Delivered from 2024 to 2026" },
  { value: "6", label: "Regions Across Asia", detail: "HK, Korea, Taiwan, Macau, Mainland China & Malaysia" },
  { value: "19+", label: "Upper Limb Cohorts", detail: "Alongside 12+ Lower Limb & Spine cohorts" },
  { value: "≤12", label: "Clinicians Per Cohort", detail: "Small-group live scanning ratio" },
];

export const collaboratingInstitutions = [
  "Korea University College of Medicine",
  "The University of Hong Kong (HKU)",
  "The Chinese University of Hong Kong (CUHK)",
  "The Hong Kong Polytechnic University (PolyU)",
  "Hong Kong College of Orthopaedic Surgeons",
  "Hong Kong Physiotherapy Association (HKPA)",
  "Chongqing Medical University",
  "Macau Yin Kui Hospital",
  "Taiwan Sports Medicine Association",
  "Hong Kong Institute of Musculoskeletal Medicine",
  "Pamela Youde Nethersole Eastern Hospital",
  "Hong Kong Metropolitan University",
];

export const presidentWelcome = {
  heading: "Embracing the Future of Patient Care with Ultrasound Technology",
  salutation: "Dear Esteemed Colleagues and Aspiring Practitioners,",
  pullQuote:
    "Ultrasound represents a cornerstone of contemporary diagnostic methodologies, offering a non-invasive, real-time glimpse into the human body’s intricate workings.",
  paragraphs: [
    "I extend a cordial welcome to you on behalf of the Asian Academy of Diagnostic Ultrasound & Musculoskeletal Disorders (AADUM). It is with genuine enthusiasm and a profound sense of duty that we champion the integration of ultrasound technology into the realm of patient care.",
    "Ultrasound represents a cornerstone of contemporary diagnostic methodologies, offering a non-invasive, real-time glimpse into the human body’s intricate workings. At AADUM, our dedication to the advancement of this technology is unwavering, as we recognize its transformative potential in guiding patients towards a more informed and empathetic journey to recovery.",
    "Rooted in a vision of progressive education and collaborative innovation, our academy aspires to reshape the domain of musculoskeletal diagnostics. We believe wholeheartedly in the power of ultrasound to elevate diagnostic precision, diminish the necessity for invasive interventions, and ultimately, usher in more tailored and efficacious therapeutic strategies.",
    "With a commitment to uphold an academic ethos that is as professional as it is humble, we invite you to partake in a culture where each discovery is celebrated, and every contribution is esteemed. Looking ahead, we embrace the collective enthusiasm of our academy’s members and the unified ambition to refine patient care through the exceptional capabilities of ultrasound technology.",
    "Please join us at AADUM, where our vision is brought into practice, and where your passion for the field can contribute to a meaningful difference in the well-being of those we serve.",
  ],
  closing: "Warm regards and in shared aspiration,",
  signatureName: "Dr. Chan Chun Ming, Alex",
  signatureCredentials: "Reg PT, DPT, MScMani, BScPT, MTSG",
  signatureRole: "President, AADUM",
};

export const missionCharter = {
  statement:
    "At the Asian Academy of Diagnostic Ultrasound & Musculoskeletal Disorders (AADUM), our mission is to set the gold standard in musculoskeletal diagnostics and patient care through the dedicated application and dissemination of advanced ultrasound technology.",
  closing:
    "In pursuit of our mission, we uphold the values of academic integrity, professional excellence, and compassionate care. AADUM is more than an academy; it is a beacon of progress in the musculoskeletal domain, illuminating the path toward a future where every patient benefits from the clarity and precision of ultrasound diagnostics.",
  pillars: [
    {
      number: "01",
      title: "Educate",
      summary:
        "Provide education and training to healthcare professionals, fostering a mastery of ultrasound techniques that will elevate their diagnostic acumen.",
      focus: "Structured Foundation, Advanced & Dry Needling Curricula",
    },
    {
      number: "02",
      title: "Innovate",
      summary:
        "Drive innovation in ultrasound diagnostics by supporting research initiatives and technological advancements that expand the boundaries of what is possible in patient care.",
      focus: "High-Resolution Sonoanatomy & Cadaveric Correlation",
    },
    {
      number: "03",
      title: "Collaborate",
      summary:
        "Build a robust community of practice by encouraging collaboration among practitioners, educators, and researchers to share knowledge and improve standards across the field.",
      focus: "Cross-Regional Faculty Across Asia-Pacific",
    },
    {
      number: "04",
      title: "Advocate",
      summary:
        "Promote the integration of ultrasound in clinical settings in Hong Kong, ensuring that patients have access to the safest, most accurate diagnostic procedures available.",
      focus: "Safe Point-of-Care Clinical Adoption in Hong Kong",
    },
    {
      number: "05",
      title: "Empower",
      summary:
        "Empower our members with the tools and confidence to make informed clinical decisions, reducing uncertainty and enhancing the quality of care delivered to patients.",
      focus: "Evidence-Based Clinical Reasoning & Referral Accuracy",
    },
  ],
};

export interface LeaderProfile {
  id: string;
  role: string;
  name: string;
  subtitle: string;
  credentialsShort: string;
  portrait: string;
  intro: string;
  sections: { heading: string; body: string }[];
  qualifications: string[];
}

export const leadershipTeam: LeaderProfile[] = [
  {
    id: "dr-alex-chan",
    role: "President",
    name: "Dr. Alex Chan",
    subtitle: "Dr. Chan Chun Ming, Alex · Physiotherapist",
    credentialsShort: "Reg PT (HK, Aus) · DPT (USA) · MScMani (PolyU) · BScPT (Aus) · PDipIPM (Korea Univ.)",
    portrait: "/images/leadership/dr-alex-chan.jpeg",
    intro:
      "As the esteemed President of AADUM, Dr. Alex Chan is a registered physiotherapist renowned for his expertise in musculoskeletal and manipulative physiotherapy. His profound interest in diagnostic musculoskeletal ultrasound is at the core of his professional pursuits.",
    sections: [
      {
        heading: "A Passionate Vision",
        body: "Alex harbors a deep-seated ambition to champion the use of musculoskeletal ultrasound within the physiotherapy community. Convinced of its diagnostic prowess, he envisions a future where MSK ultrasound is a cornerstone in physiotherapeutic diagnostics, leading to enhanced treatment precision and superior patient outcomes.",
      },
      {
        heading: "Dedication to Professional Advancement",
        body: "Fueled by a relentless drive to elevate the standards of patient care, Alex is committed to enlightening healthcare professionals about the transformative impact of MSK ultrasound. His leadership is rooted in a desire to catalyze change and foster a new era of informed treatment strategies.",
      },
      {
        heading: "An Ode to Mentorship",
        body: "In a heartfelt tribute, Alex credits an unnamed mentor for their pivotal influence in his professional life. This mentor’s wisdom and guidance have been a beacon, illuminating the path to his profound engagement with MSK ultrasound.",
      },
    ],
    qualifications: [
      "Registered Physiotherapist (HK, Aus)",
      "Doctor of Physical Therapy (AU, USA)",
      "Master of Science in Manipulative Physiotherapy (PolyU, HK)",
      "Bachelor of Science in Physiotherapy (CU, Aus)",
      "Diploma in Interventional Pain Medicine (Korea University Medical School, Korea)",
      "Elbow / Wrist / Hand (Martinolli Ultrasound, Italy)",
      "Upper Limb Peripheral Nerve (Martinolli Ultrasound, Amsterdam)",
      "Hip / Knee / Ankle / Foot (Martinolli Ultrasound, Taiwan)",
      "Shoulder / Hip (Martinolli Ultrasound, Hong Kong)",
      "Distal Upper Limb (Martinolli Ultrasound, Hong Kong)",
      "Diagnostic & Interventional Ultrasound of the Spine (Sonoskill, Amsterdam)",
      "Ultrasound Guided Dry Needling (MSKM)",
    ],
  },
  {
    id: "dr-samuel-chan",
    role: "Vice-President",
    name: "Dr. Chan Hoi Chung, Samuel",
    subtitle: "General Practitioner · Honorary Clinical Assistant Professor (HKU)",
    credentialsShort: "Hon. Clin. Asst. Prof. (HKU) · MSc MSK Medicine · MSc Cardiology · MSc Endocrinology (CUHK)",
    portrait: "/images/leadership/dr-samuel-chan.png",
    intro:
      "Dr. Samuel Chan is the distinguished Vice-President of The Asian Academy of Diagnostic Ultrasound & Musculoskeletal Disorders (AADUM). With an extensive background in healthcare, Dr. Chan’s diverse qualifications and expertise are a testament to his commitment to excellence in the medical profession.",
    sections: [
      {
        heading: "A Diverse Medical Expertise",
        body: "Dr. Chan is recognized for his broad knowledge base, which spans multiple disciplines within medicine. His multifaceted expertise is a significant boon to AADUM, where he plays a crucial role in guiding the organization towards new heights in healthcare provision and education.",
      },
      {
        heading: "Leadership with Honor",
        body: "As Vice-President, Samuel’s influence extends to various facets of AADUM’s operations, from strategic planning to educational initiatives. His dedication to the advancement of healthcare standards is a source of inspiration for all members of the academy.",
      },
      {
        heading: "A Personal Touch",
        body: "Beyond his professional achievements, Dr. Chan is also known for his fervent passion for sports instruction. His involvement in the training and assessment of sports instructors reflects his commitment to fostering a holistic approach to health and wellness.",
      },
    ],
    qualifications: [
      "Honorary Clinical Assistant Professor, Department of Family Medicine and Primary Care (HKU)",
      "Master of Science in Musculoskeletal Medicine and Rehabilitation (CUHK)",
      "Master of Science in Cardiology (Advanced Cardiology Practice) (CUHK)",
      "Master of Science in Endocrinology and Diabetes (CUHK)",
      "Diploma in Internal Medicine (CUHK)",
      "Postgraduate Diploma in Internal Medicine and Therapeutics (HKU)",
      "Postgraduate Diploma in Clinical Dermatology, Queen Mary University of London",
      "Diploma in Child Health (Sydney)",
      "Diploma in Practical Dermatology (Cardiff)",
      "Diploma in Family Medicine (CUHK)",
      "Diploma in Child and Adolescent Health (HKU)",
      "Diploma in Community Psychological Medicine (HKU)",
    ],
  },
];

export type CourseTrack = "Foundation" | "Advanced" | "Dry Needling";

export interface CourseItem {
  id: string;
  code: string;
  track: CourseTrack;
  title: string;
  subtitle: string;
  regions: string;
  cohort: string;
  schedule: string;
  duration: string;
  time: string;
  standardFee: string;
  earlyBirdFee: string;
  earlyBirdLabel?: string;
  capacity: string;
  notesHighlight: string;
  summary: string;
  highlights: string[];
  eligibility?: string;
  posterPreview: string;
  brochureUrl: string;
  brochureIsPdf: boolean;
}

export const courses: CourseItem[] = [
  {
    id: "spine-foundation",
    code: "AADUM-SP03",
    track: "Foundation",
    title: "Spine Musculoskeletal Ultrasound Foundation",
    subtitle: "Applied Anatomy for Guiding Physiotherapy Practice",
    regions: "Cervical, Thoracic & Lumbar Spine",
    cohort: "Group 3",
    schedule: "20 December 2026 (Sun)",
    duration: "1-Day Intensive",
    time: "09:00 – 18:00",
    standardFee: "HKD 4,500",
    earlyBirdFee: "HKD 4,200",
    capacity: "12 Clinicians",
    notesHighlight: "400+ pages full-colour sonoanatomy notes",
    summary:
      "Go beyond spinal palpation with real-time visualization of cervical, thoracic, and lumbar anatomy—differentiating hypertrophic facets, segmental mobility, and deep paraspinal structures to guide manual therapy and safe needling.",
    highlights: [
      "Cervical, thoracic, and lumbar key muscles, tendons, ligaments, and nerves",
      "Enhanced differentiation of hypertrophic facets and anatomical variations",
      "Real-time visualization of segmental mobility and structural integrity",
      "Step-by-step guided live scanning practice in small groups",
    ],
    posterPreview: "/posters/spine-foundation.png",
    brochureUrl: "/posters/spine-foundation.png",
    brochureIsPdf: false,
  },
  {
    id: "upper-limb-foundation",
    code: "AADUM-UL19",
    track: "Foundation",
    title: "Upper Limb Musculoskeletal Ultrasound Foundation",
    subtitle: "Applied Anatomy for Guiding Physiotherapy Practice",
    regions: "Shoulder, Elbow & Wrist",
    cohort: "Group 19 / Next Intake",
    schedule: "Next Cohort Open for Enquiry",
    duration: "1-Day Intensive",
    time: "09:00 – 18:00",
    standardFee: "HKD 4,500",
    earlyBirdFee: "HKD 4,000",
    capacity: "12 Clinicians",
    notesHighlight: "500+ pages full-colour sonoanatomy notes",
    summary:
      "Our flagship upper-extremity foundation course helping physiotherapists look beyond origin and insertion to visualize shoulder, elbow, and wrist anatomy layer by layer.",
    highlights: [
      "Layer-by-layer scanning of shoulder, elbow, and wrist structures",
      "Key muscles, tendons, ligaments, and peripheral nerves",
      "Clinical interpretation linked directly to physiotherapy reasoning",
      "Step-by-step supervised live scanning in small cohorts",
    ],
    posterPreview: "/posters/upper-limb-foundation-preview.jpg",
    brochureUrl: "/posters/upper-limb-foundation.pdf",
    brochureIsPdf: true,
  },
  {
    id: "lower-limb-foundation",
    code: "AADUM-LL13",
    track: "Foundation",
    title: "Lower Limb Musculoskeletal Ultrasound Foundation",
    subtitle: "Applied Anatomy for Guiding Physiotherapy Practice",
    regions: "Hip, Knee & Ankle",
    cohort: "Group 13",
    schedule: "Registration Open (Date TBA)",
    duration: "1-Day Intensive",
    time: "09:00 – 18:00",
    standardFee: "HKD 4,500",
    earlyBirdFee: "HKD 4,000",
    capacity: "12 Clinicians",
    notesHighlight: "500+ pages full-colour sonoanatomy notes",
    summary:
      "Develop a clinically relevant anatomical lens across the hip, knee, and ankle—identifying subtle soft-tissue and nerve entrapments that routine palpation frequently misses.",
    highlights: [
      "Comprehensive scanning protocols for hip, knee, and ankle",
      "Layer-by-layer sonoanatomy linked to common clinical presentations",
      "Peripheral nerve & ligament assessment including ACL & ATFL views",
      "Guided small-group live scanning and clinical reasoning cases",
    ],
    posterPreview: "/posters/lower-limb-foundation-preview.jpg",
    brochureUrl: "/posters/lower-limb-foundation.pdf",
    brochureIsPdf: true,
  },
  {
    id: "lower-limb-dry-needling",
    code: "AADUM-DN05",
    track: "Dry Needling",
    title: "Lower Limb Ultrasound-Guided Dry Needling Foundation",
    subtitle: "Precision Needling for Repeatable Results — Where Dry Needling Meets Science",
    regions: "Hip, Knee & Ankle Pathologies",
    cohort: "Group 5",
    schedule: "Registration Open (Date TBA)",
    duration: "1-Day Practical",
    time: "09:00 – 18:00",
    standardFee: "HKD 4,300",
    earlyBirdFee: "HKD 4,000",
    earlyBirdLabel: "Group of 2 (each)",
    capacity: "8–12 Clinicians",
    notesHighlight: "In-plane & out-of-plane needle visualization protocols",
    summary:
      "Master real-time ultrasound needle visualization for trigger points, tendinopathy, fascia, and perineural structures across common hip, knee, and ankle pathologies.",
    highlights: [
      "Anatomical & scientific foundations of ultrasound-guided dry needling",
      "Targeted needling: trigger points, tendinopathy, fascia & perineural techniques",
      "Step-by-step in-plane and out-of-plane needle visualization",
      "Strict infection control standards and safe clinical execution",
    ],
    eligibility: "Exclusively open to licensed health practitioners qualified to perform dry needling.",
    posterPreview: "/posters/lower-limb-dry-needling.jpeg",
    brochureUrl: "/posters/lower-limb-dry-needling.jpeg",
    brochureIsPdf: false,
  },
  {
    id: "advanced-knee",
    code: "AADUM-AK05",
    track: "Advanced",
    title: "MSK Ultrasound Advanced Series: Mastering Knee Structures & Pathologies",
    subtitle: "Targeted Treatment & Appropriate Orthopaedic Referrals",
    regions: "Deep & Non-Standard Knee Anatomy",
    cohort: "Group 5",
    schedule: "Registration Open (Date TBA)",
    duration: "1-Day Masterclass",
    time: "09:00 – 18:00",
    standardFee: "HKD 5,000",
    earlyBirdFee: "HKD 4,500",
    capacity: "≤12 Clinicians",
    notesHighlight: "Cadaveric correlations + GE Logiq E10s high-res atlas",
    summary:
      "Move well beyond routine quadriceps and patellar tendon scans to master complex knee stabilizers, posteromedial/posterolateral corners, and non-standard diagnostic views.",
    highlights: [
      "Non-standard clinical views critical for complex knee presentations",
      "High-resolution ultrasound captures from state-of-the-art E10s systems",
      "Side-by-side cadaveric correlations and labelled anatomical diagrams",
      "Clinical decision-making for targeted rehab vs. orthopaedic referral",
    ],
    posterPreview: "/posters/advanced-knee-preview.jpg",
    brochureUrl: "/posters/advanced-knee.pdf",
    brochureIsPdf: true,
  },
  {
    id: "advanced-ankle",
    code: "AADUM-AA03",
    track: "Advanced",
    title: "MSK Ultrasound Advanced Series: Mastering Ankle Structures & Pathologies",
    subtitle: "Two-Day Masterclass for Complex Foot & Ankle Presentations",
    regions: "Subtalar, Retinaculum, Chopart & Lisfranc",
    cohort: "Group 3",
    schedule: "Registration Open (Date TBA)",
    duration: "2-Day Masterclass",
    time: "09:30 – 17:00",
    standardFee: "HKD 6,500",
    earlyBirdFee: "HKD 5,800",
    capacity: "≤12 Clinicians",
    notesHighlight: "Cadaveric correlations + GE Logiq E10s high-res atlas",
    summary:
      "An intensive two-day deep dive beyond standard ATFL/CFL scanning—covering the subtalar joint, retinaculum injuries, Chopart and Lisfranc joints, and deep peroneal branches.",
    highlights: [
      "Subtalar joint, retinaculum injury, Chopart & Lisfranc joint scanning",
      "Deep peroneal nerve branches and subtle midfoot/hindfoot pathologies",
      "Cadaveric correlations with full-colour labelled anatomical diagrams",
      "High-definition GE Logiq E10s ultrasound reference imagery",
    ],
    posterPreview: "/posters/advanced-ankle-preview.jpg",
    brochureUrl: "/posters/advanced-ankle.pdf",
    brochureIsPdf: true,
  },
];

export const featuredGallery = [
  {
    src: "/images/events/korea-2026-1.jpeg",
    title: "Korea University Medicine — 2027 Fellowship Faculty",
    location: "Seoul, South Korea",
    date: "Dec 2026",
    category: "International Faculty",
  },
  {
    src: "/images/events/hkcos-2026.jpeg",
    title: "Hong Kong College of Orthopaedic Surgeons Workshop",
    location: "Hong Kong",
    date: "Nov 2026",
    category: "Medical Society",
  },
  {
    src: "/images/events/macau-2026.jpeg",
    title: "Macau Physical Therapists Association Special Lecture",
    location: "Macau",
    date: "Nov 2026",
    category: "Regional Lecture",
  },
  {
    src: "/images/events/chongqing-2026.jpeg",
    title: "Chongqing Medical University Anatomy Workshop",
    location: "Chongqing, China",
    date: "Nov 2026",
    category: "Cadaveric Anatomy",
  },
  {
    src: "/images/events/polyu-hkpa-2026.jpeg",
    title: "Shoulder Ultrasound in Focus — PolyU & HKPA",
    location: "Hong Kong",
    date: "Oct 2026",
    category: "University Seminar",
  },
  {
    src: "/images/events/taiwan-2026.jpeg",
    title: "Taiwan International MSK Ultrasound & Laser Course",
    location: "Taoyuan, Taiwan",
    date: "Jun 2026",
    category: "International Course",
  },
  {
    src: "/images/workshops/carousel-02.jpg",
    title: "Applied Sonoanatomy & Coronoid Pathology Lecture",
    location: "Hong Kong",
    date: "AADUM Series",
    category: "Foundation Course",
  },
  {
    src: "/images/workshops/carousel-01.jpg",
    title: "Hands-On Small-Group Live Scanning Practice",
    location: "Kwai Chung, HK",
    date: "AADUM Lab",
    category: "Practical Training",
  },
  {
    src: "/images/workshops/carousel-03.jpg",
    title: "Upper Limb Scanning Demonstration & Clinical Reasoning",
    location: "Hong Kong",
    date: "AADUM Lab",
    category: "Foundation Course",
  },
  {
    src: "/images/workshops/carousel-04.jpg",
    title: "Guided Transducer Handling & Live Feedback",
    location: "Hong Kong",
    date: "AADUM Lab",
    category: "Practical Training",
  },
  {
    src: "/images/workshops/carousel-05.jpg",
    title: "One-on-One Probe Ergonomics & Anatomy Identification",
    location: "Hong Kong",
    date: "AADUM Lab",
    category: "Practical Training",
  },
  {
    src: "/images/workshops/carousel-06.jpg",
    title: "Sports Therapy MSK Diagnostic Ultrasound Workshop",
    location: "Hong Kong",
    date: "2024",
    category: "Workshop",
  },
  {
    src: "/images/workshops/carousel-07.jpg",
    title: "Cohort Scanning Station & Peer Practice",
    location: "Hong Kong",
    date: "AADUM Lab",
    category: "Practical Training",
  },
  {
    src: "/images/workshops/carousel-08.jpg",
    title: "Clinical Musculoskeletal Ultrasound Session",
    location: "Hong Kong",
    date: "AADUM Series",
    category: "Workshop",
  },
  {
    src: "/images/workshops/carousel-09.jpg",
    title: "Physiotherapy Cohort Practical Scanning Assessment",
    location: "Hong Kong",
    date: "AADUM Series",
    category: "Practical Training",
  },
  {
    src: "/images/workshops/carousel-10.jpg",
    title: "AADUM Course Graduates & Faculty Group Photo",
    location: "Hong Kong",
    date: "AADUM Series",
    category: "Cohort",
  },
  {
    src: "/images/workshops/carousel-11.jpg",
    title: "Small-Group Live Ultrasound Imaging Lab",
    location: "Hong Kong",
    date: "AADUM Lab",
    category: "Practical Training",
  },
  {
    src: "/images/workshops/carousel-12.jpg",
    title: "Real-Time Musculoskeletal Visualization Mentorship",
    location: "Hong Kong",
    date: "AADUM Lab",
    category: "Practical Training",
  },
  {
    src: "/images/workshops/carousel-13.jpg",
    title: "Diagnostic Ultrasound Education & Clinical Highlights",
    location: "Hong Kong",
    date: "AADUM",
    category: "Academy Highlight",
  },
];
