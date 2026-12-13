export type EventCategory =
  | "AADUM Course"
  | "Academic & Institutional"
  | "International"
  | "Webinar";

export interface ArchiveEvent {
  id: number;
  title: string;
  description: string;
  date: string;
  year: number;
  region: string;
  category: EventCategory;
  photoCount: number;
  coverImage?: string;
}

export const archiveEvents: ArchiveEvent[] = [
  {
    "id": 1,
    "title": "International Faculty at Korea University’s 2027 Fellowship in Interventional Pain Medicine",
    "description": "Alex was invited to serve as an international faculty speaker and workshop instructor at the 2027 Fellowship in Interventional Pain Medicine, organized by Korea University. He delivered three lectures on musculoskeletal ultrasound and functional assessment and led three hands-on workshops covering the thoracic outlet, elbow, and lumbar paraspinal regions.",
    "date": "4 to 6-12-2026",
    "year": 2026,
    "region": "Korea",
    "category": "International",
    "photoCount": 4,
    "coverImage": "/images/events/korea-2026-1.jpeg"
  },
  {
    "id": 2,
    "title": "Ultrasound Workshop organised by the Hong Kong College of Orthopaedic Surgeons",
    "description": "Alex was invited to give a lecture on elbow anatomy and pathology at its Ultrasound Workshop.",
    "date": "29-11-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 3,
    "coverImage": "/images/events/hkcos-2026.jpeg"
  },
  {
    "id": 3,
    "title": "Beyond the Surface, Beneath the Skin – A Journey into Musculoskeletal Ultrasound from a Physiotherapy Perspective",
    "description": "This special lecture was organised by the Macau Physical Therapists Association.",
    "date": "22-11-2026",
    "year": 2026,
    "region": "Macau",
    "category": "International",
    "photoCount": 4,
    "coverImage": "/images/events/macau-2026.jpeg"
  },
  {
    "id": 4,
    "title": "Anatomy Workshop at Chongqing Medical University (Jinyun Campus)",
    "description": "在重慶醫科大學舉行的解剖工作坊",
    "date": "13 to 15-11-2026",
    "year": 2026,
    "region": "Mainland China",
    "category": "International",
    "photoCount": 1,
    "coverImage": "/images/events/chongqing-2026.jpeg"
  },
  {
    "id": 5,
    "title": "Upper Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "8-11-2026 (Group 19)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2
  },
  {
    "id": 6,
    "title": "Shoulder Ultrasound in Focus",
    "description": "This was a seminar held at The Hong Kong Polytechnic University by HKPA.",
    "date": "29-10-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 3,
    "coverImage": "/images/events/polyu-hkpa-2026.jpeg"
  },
  {
    "id": 7,
    "title": "Webinar on MSK Ultrasound Hip Sonoanatomy and Pathologies organised by Hong Kong Institute of Musculoskeletal Medicine",
    "description": "",
    "date": "13-10-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Webinar",
    "photoCount": 3
  },
  {
    "id": 8,
    "title": "Lower Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "4-10-2026 (Group 12)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2
  },
  {
    "id": 9,
    "title": "Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Clinical Practice",
    "description": "This three-day course, comprising 24 contact hours, was organized by the Macau Allied Health Association and Man Ho Bodycare Company Limited. It covered basic ultrasound physics and principles, as well as the relevant anatomy and scanning techniques for the shoulder, elbow, wrist, hip, knee, and ankle.",
    "date": "20 Sept, 11 Oct & 1 Nov 2026",
    "year": 2026,
    "region": "Macau",
    "category": "International",
    "photoCount": 4
  },
  {
    "id": 10,
    "title": "Dr. Alex Chan MSK Ultrasound Advanced Series: Mastering Knee Structures and Pathologies",
    "description": "",
    "date": "13-9-2026 (Group 4)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 3
  },
  {
    "id": 11,
    "title": "Spine Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "30-8-2026 (Group 3)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2
  },
  {
    "id": 12,
    "title": "Beyond The Surface Beneath The Skin: Dissecting the Knee with Musculoskeletal Ultrasound",
    "description": "This was a six-hour workshop with hands-on practice, held at Metropolitan University for HKPC members.",
    "date": "29-8-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 4
  },
  {
    "id": 13,
    "title": "Webinar on the Anatomy of Lateral Ankle Sprain organized by the Malaysia Physiotherapy Student Association",
    "description": "",
    "date": "21-8-2026",
    "year": 2026,
    "region": "Malaysia",
    "category": "Webinar",
    "photoCount": 1
  },
  {
    "id": 14,
    "title": "Anatomy Workshop at Chongqing Medical University (Jinyun Campus)",
    "description": "在重慶醫科大學舉行的解剖工作坊",
    "date": "14 to 16-8-2026",
    "year": 2026,
    "region": "Mainland China",
    "category": "International",
    "photoCount": 3
  },
  {
    "id": 15,
    "title": "Spine Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "9-8-2026 (Group 2)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 3
  },
  {
    "id": 16,
    "title": "Spine Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "2-8-2026 (Group 1)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 3
  },
  {
    "id": 17,
    "title": "Upper Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "12-7-2026 (Group 18)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2
  },
  {
    "id": 18,
    "title": "Advanced Musculoskeletal Pain Ultrasound and Intervention Symposium with Hands-on Workshop",
    "description": "Dr. Chan was invited as one of the tutors at the workshop held at the Pamela Youde Nethersole Eastern Hospital.",
    "date": "30-6-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 3
  },
  {
    "id": 19,
    "title": "超音波引導物理治療 x 高能量雷射臨床應用國際課程",
    "description": "這是由桃園市物理治療師公會 及 台灣運動物理治療學會 在台灣 聯新國際醫院 舉行的國際課程。陳博士獲邀出席為講者，分享 超音波的基礎理論 及 如何把超音波應用於物理治療的領域。",
    "date": "27-6-2026",
    "year": 2026,
    "region": "Taiwan",
    "category": "International",
    "photoCount": 2,
    "coverImage": "/images/events/taiwan-2026.jpeg"
  },
  {
    "id": 20,
    "title": "Webinar on Frozen Shoulder organized by the MSK Ultrasound Committee of the Hong Kong College of Orthopaedic Surgeons and Hong Kong Physiotherapy Association",
    "description": "",
    "date": "20-6-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Webinar",
    "photoCount": 2
  },
  {
    "id": 21,
    "title": "Lower Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "14-6-2026 (Group 11)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2
  },
  {
    "id": 22,
    "title": "Applications of Ultrasound in Functional Assessment and Physiotherapy Management of Back Pain",
    "description": "at Multi-Specialty Medical MEGA Conference 2026",
    "date": "6 & 7-6-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 2
  },
  {
    "id": 23,
    "title": "Dr. Alex Chan MSK Ultrasound Advanced Series: Mastering Ankle Structures and Pathologies",
    "description": "",
    "date": "31-5-2026 (Group 2, Part Two)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 1
  },
  {
    "id": 24,
    "title": "Speaker for Module MRGO6301: Musculoskeletal Ultrasound in Musculoskeletal Medicine, Rehabilitation and Geriatric Orthopaedics (The Chinese University of Hong Kong)",
    "description": "The module covered ultrasound machine knobology and terminology, selection of ultrasound machines and probes for clinical applications, and the applications of musculoskeletal ultrasound in medicine. It was held at the Orthopaedic Learning Centre, Li Ka Shing Specialist Clinic, Prince of Wales Hospital.",
    "date": "28-5-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 1
  },
  {
    "id": 25,
    "title": "Clinical and Anatomical Masterclass at Macau Yin Kui Hospital",
    "description": "Inside the Knee: A 360° Clinical and Anatomical Masterclass 16-5- 2026 Inside the Ankle: A 360° Clinical and Anatomical Masterclass",
    "date": "17-5-2026",
    "year": 2026,
    "region": "Macau",
    "category": "International",
    "photoCount": 3
  },
  {
    "id": 26,
    "title": "Dr. Alex Chan MSK Ultrasound Advanced Series: Mastering Ankle Structures and Pathologies",
    "description": "",
    "date": "10-5-2026 (Group 2, Part One)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 1
  },
  {
    "id": 27,
    "title": "Ultrasound Anatomy Course",
    "description": "This course was organized by BODYCARE. The full program consisted of 8 sessions. The contents of this session focused on introduction to the applications of ultrasound in physiotherapy.",
    "date": "8-5-2026 to 3-7-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 1
  },
  {
    "id": 28,
    "title": "Integrating musculoskeletal ultrasound into physiotherapy practice: advancing clinical reasoning, patient safety, and timely referral to orthopaedic care",
    "description": "This was a guest lecture about musculoskeletal ultrasound at the Hong Kong College of Orthopaedic Surgeons Scientific Meeting 2026 .",
    "date": "2-5-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 3
  },
  {
    "id": 29,
    "title": "The Living Knee: MSK Ultrasound in Physiotherapy Practice",
    "description": "This was a three-hour session organised by the Association of Private Physiotherapists of Hong Kong. It was a comprehensive session combining a focused lecture, live scanning demonstration and Q & A.",
    "date": "27-4-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 2
  },
  {
    "id": 30,
    "title": "Upper Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "12-4-2026 (Group 17)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 3
  },
  {
    "id": 31,
    "title": "Webinar on Common Elbow Disorders – Role of Ultrasound, Surgery and Physiotherapists",
    "description": "This webinar was organized by the Musculoskeletal Ultrasound Committee of the Hong Kong College of Orthopaedic Surgeons and Hong Kong Physiotherapy Association.",
    "date": "11-4-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Webinar",
    "photoCount": 4
  },
  {
    "id": 32,
    "title": "Anatomy Workshop at Chongqing Medical University (Jinyun Campus)",
    "description": "在重慶醫科大學舉行的解剖工作坊",
    "date": "4 to 6-4-2026",
    "year": 2026,
    "region": "Mainland China",
    "category": "International",
    "photoCount": 2
  },
  {
    "id": 33,
    "title": "Lower Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "22-3-2026 (Group 10)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4
  },
  {
    "id": 34,
    "title": "Martinoli Masters-3 MSK Ultrasound of the Distal Lower Extremity",
    "description": "",
    "date": "13 to 15-3-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4
  },
  {
    "id": 35,
    "title": "Sonoanatomy and Sonopathologies of Elbow, Wrist and Finger",
    "description": "Zoom talk for Hong Kong Institute of Musculoskeletal Medicine (香港肌骼醫學研究中心)",
    "date": "10-3-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Webinar",
    "photoCount": 1
  },
  {
    "id": 36,
    "title": "Dr. Alex Chan MSK Ultrasound Advanced Series: Mastering Ankle Structures and Pathologies",
    "description": "",
    "date": "8-3-2026 (Group 1)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 3
  },
  {
    "id": 37,
    "title": "Dr. Alex Chan MSK Ultrasound Advanced Series: Mastering Knee Structures and Pathologies",
    "description": "",
    "date": "1-3-2026 (Group 3)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4
  },
  {
    "id": 38,
    "title": "Musculoskeletal Ultrasound Workshop (Anatomy and Common Pathology in Geriatric Population)",
    "description": "One day training for physiotherapists at the Hong Kong Family Welfare Society Centre",
    "date": "25-2-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 4
  },
  {
    "id": 39,
    "title": "Upper Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "1-2-2026 (Group 16)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 3
  },
  {
    "id": 40,
    "title": "Anatomy Workshop at Chongqing Medical University (Jinyun Campus)",
    "description": "在重慶醫科大學舉行的解剖工作坊",
    "date": "23 to 25-1-2026",
    "year": 2026,
    "region": "Mainland China",
    "category": "International",
    "photoCount": 1
  },
  {
    "id": 41,
    "title": "上肢組織及結構超聲波顯影診斷技術培訓課程",
    "description": "這是為循道衛理楊震社會服務處提供的物理治療師(一天)培訓課程。",
    "date": "15-1-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 3
  },
  {
    "id": 42,
    "title": "Advanced Knee Anatomy & Clinical Examination Workshop",
    "description": "This was a 7 hours face-to-face and hands-on training held at the Thei Chai Wan Campus. This course focusing on developing a deep, layer-by-layer understanding of the knee as a functional system linking morphology to movement and pathology.",
    "date": "12 & 16-1-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 2
  },
  {
    "id": 43,
    "title": "Lower Limb Ultrasound-Guided Dry Needling Foundation Workshop",
    "description": "",
    "date": "11-1-2026 (Group 4)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4
  },
  {
    "id": 44,
    "title": "Upper Limb Ultrasound with an Orthopaedic and Rheumatology Perspective",
    "description": "Alex was one of the speakers at the Upper Limb MSK Ultrasound Workshop held at the School of Clinical Medicine Department of Orthopaedics & Traumatology (HKU).",
    "date": "10-1-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 3
  },
  {
    "id": 45,
    "title": "Lower Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "4-1-2026 (Group 9)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 3
  },
  {
    "id": 46,
    "title": "「結構思維」與「功能思維」會帶來甚麼不同？ 分享會",
    "description": "這昰由PerformanceFix 聯同Dr Alex Chan 舉辦的深度分享會，形式包括主題講座、現場示範及問答環節，內容為從兩個不同的角度了解身體的變化與疼痛的發生。 Alex分享的部份以超聲波為核心，展示「結構」與「功能」的互動，以視覺化評估讓檢查從「感覺」變得「可視化」，讓出席者了解「結構變化」與「動態表現」之間的關聯。",
    "date": "28-12-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 2
  },
  {
    "id": 47,
    "title": "Upper Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "21-12-2025 (Group 15)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2
  },
  {
    "id": 48,
    "title": "超越觸診：以視覺化角度進行功能性診斷 – 讓超聲波成為運動的聽診器 講座暨工作坊",
    "description": "受 TISHI 台灣跨領域運動健康協會 邀請，到台北在協會的年會上擔任演講者並親自帶領實習環節。",
    "date": "14-12-2025",
    "year": 2025,
    "region": "Taiwan",
    "category": "International",
    "photoCount": 4
  },
  {
    "id": 49,
    "title": "超聲波在運動創傷與物理治療中的應用 主題講座",
    "description": "受 台灣運動醫學學會 (Sports Medicine Association R.O.C.) 邀請到台北作主題分享。",
    "date": "13-12-2025",
    "year": 2025,
    "region": "Taiwan",
    "category": "International",
    "photoCount": 4
  },
  {
    "id": 50,
    "title": "Beyond Palpation: A Visual Approach to Functional Assessment – Ultrasound as a Stethoscope for Movement",
    "description": "Alex was one of the speakers at the 2025-2026 Fellowship in Intervention Pain Medicine. This was a three-day conference held at the Korea University (College of Medicine).",
    "date": "28 to 30-11-2025",
    "year": 2025,
    "region": "Korea",
    "category": "International",
    "photoCount": 3
  },
  {
    "id": 51,
    "title": "香港中醫骨傷學會 超聲波引導乾針治療講座",
    "description": "",
    "date": "23-11-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 1
  },
  {
    "id": 52,
    "title": "MSK Ultrasound Advanced Series 1: Mastering Knee Structures and Pathologies",
    "description": "",
    "date": "9-11-2025 (Group 2)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 53,
    "title": "Upper Limb Foundation for Physiotherapist",
    "description": "",
    "date": "19-10-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2
  },
  {
    "id": 54,
    "title": "MSK Ultrasound Advanced Series 1: Mastering Knee Structures and Pathologies",
    "description": "",
    "date": "12-10-2025 (Group 1)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 55,
    "title": "Upper Limb Musculoskeletal Ultrasound Fundation for Physiotherapists",
    "description": "",
    "date": "28-9-2025 (Group 14)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 56,
    "title": "Lower Limb Musculoskeletal Ultrasound Foundation for Physiotherapists",
    "description": "",
    "date": "31-8-2025 (Group 8)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 57,
    "title": "Upper Limb Musculoskeletal Ultrasound Foundation",
    "description": "",
    "date": "17-8-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 58,
    "title": "HKPA MSK Knee & Ankle Ultrasound Workshop",
    "description": "This workshop was organized by HKPA 香港物理治療學會. It included 2.5 hours of lecture about knee and ankle anatomy and 2 hours of hands-on practical training session.",
    "date": "10-8-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 4
  },
  {
    "id": 59,
    "title": "Beyond the Surface, Beneath the Skin: A Journey into Musculoskeletal Ultrasound in Physiotherapy Perspective",
    "description": "This was a 4 hours Musculoskeletal Ultrasound Lecture organized by The Hong Kong Physiotherapy Association (HKPA), in collaboration with Pacific Medical Systems Ltd. and Department of Rehabilitation Sciences of The Hong Kong Polytechnic University and was held at the The Hong Kong Polytechnic University.",
    "date": "10-8-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 8
  },
  {
    "id": 60,
    "title": "Upper Limb Musculoskeletal Ultrasound Fundation for Physiotherapists",
    "description": "",
    "date": "3-8-2025 (Group 13)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4
  },
  {
    "id": 61,
    "title": "Musculoskeletal Cadaver Dissection Workshop at National Chi Nan University (國立暨南大學大體解剖工作坊)",
    "description": "This workshop was jointly held by our academy and the Fukuzawa Acupotomology Research Institute and was held in National Chi Nan University (Guangzhou).",
    "date": "25 to 27-7-2025",
    "year": 2025,
    "region": "Mainland China",
    "category": "International",
    "photoCount": 4
  },
  {
    "id": 62,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Lower Extremity for Physiotherapists",
    "description": "",
    "date": "13-7-2025 (Group 7)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4
  },
  {
    "id": 63,
    "title": "Lower Limb Ultrasound-Guided Dry Needling Foundation Workshop",
    "description": "",
    "date": "29-6-2025 (Group 3)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 64,
    "title": "Beyond the Surface, Beneath the Skin: Musculoskeletal Ultrasound in Physiotherapy Perspective & Ultrasound-Guided Interventions",
    "description": "This was a zoom symposium organized by HKPA (香港物理治療學會) and Pacific Medical Systems. It was a tremendous honor to participate as a speaker in the symposium. Over 1,500 physiotherapists registered and ultimately more than 600 fellow professionals enthusiastically attended. During my presentation, I highlighted the clinical application of musculoskeletal ultrasound in physiotherapy, with a particular focus on the clinical practice and demonstrated efficacy of Ultrasound-guided Dry Needling.",
    "date": "26-6-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Webinar",
    "photoCount": 1
  },
  {
    "id": 65,
    "title": "MSK Ultrasound Adventure (An Interactive Workshop for Physio Students) organised by Hong Kong Physiotherapy Concern",
    "description": "",
    "date": "7-6-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 8
  },
  {
    "id": 66,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Upper Extremity for Physiotherapists",
    "description": "",
    "date": "1-6-2025 (Group 12)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 67,
    "title": "Hands-on Workshop on Portable Diagnostic Ultrasound for Upper Limb Physiotherapy",
    "description": "",
    "date": "25-5-2025 (Group 2)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 1
  },
  {
    "id": 68,
    "title": "Sonoanatomical Insights: Ultrasound-Guided Intervention for Upper Trapezius and Calf Muscles (Zoom Lecture)",
    "description": "",
    "date": "21-5-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Webinar",
    "photoCount": 4
  },
  {
    "id": 69,
    "title": "Speaker for MSc in Musculoskeletal Medicine, Rehabilitation and Geriatric Orthopaedics held by the Department of Orthopaedics & Traumatology, The Chinese University of Hong Kong.",
    "description": "",
    "date": "19-5-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 2
  },
  {
    "id": 70,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Lower Extremity for Physiotherapists",
    "description": "",
    "date": "18-5-2025 (Group 6)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4
  },
  {
    "id": 71,
    "title": "Lower Limb Ultrasound-Guided Dry Needling Foundation Workshop",
    "description": "",
    "date": "27-4-2025 (Group 2)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 8
  },
  {
    "id": 72,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Upper Extremity for Physiotherapists",
    "description": "",
    "date": "13-4-2025 (Group 11)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 73,
    "title": "The Hong Kong College of Orthopaedic Surgeons Scientific Meeting",
    "description": "Topic: Application of MSK USG in Physiotherapy Perspective .",
    "date": "6-4-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 3
  },
  {
    "id": 74,
    "title": "Musculoskeletal Cadaver Dissection Workshop (大體精細解剖課程)",
    "description": "This workshop was jointly held by our academy and the Fukuzawa Acupotomology Research Institute and was held in Jinan University (Guangzhou).",
    "date": "28 to 30-3-2025",
    "year": 2025,
    "region": "Mainland China",
    "category": "International",
    "photoCount": 4
  },
  {
    "id": 75,
    "title": "Sharing at Point-of-care Ultrasound 101 (中醫 超聲波 基礎課程) held by the University of Hong Kong Bachelor of Chinese Medicine (Full-time) Alumni Association",
    "description": "",
    "date": "9-3-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 2
  },
  {
    "id": 76,
    "title": "Speaker at the Department of Rehabilitation Science of the Hong Kong Polytechnic University on Physiotherapy Diagnosis and Management on Sports Shoulder Injuries",
    "description": "",
    "date": "8-3-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 3
  },
  {
    "id": 77,
    "title": "Lower Limb Ultrasound-Guided Dry Needling Foundation Workshop",
    "description": "",
    "date": "2-3-2025 (Group 1)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4
  },
  {
    "id": 78,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Lower Extremity for Physiotherapists",
    "description": "",
    "date": "23-2-2025 (Group 5)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 8
  },
  {
    "id": 79,
    "title": "Sharing at the 18th Annual Symposium of the Hong Kong Society for Hand Therapy",
    "description": "",
    "date": "22-2-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 1
  },
  {
    "id": 80,
    "title": "Hands-on Workshop on Portable Diagnostic Ultrasound for Upper Limb Physiotherapy",
    "description": "",
    "date": "16-2-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 81,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Upper Extremity for Physiotherapists",
    "description": "",
    "date": "26-1-2025 (Group 10)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2
  },
  {
    "id": 82,
    "title": "Musculoskeletal Ultrasound Workshop II (Institute of Advanced Allied Health Studies)",
    "description": "",
    "date": "22-1-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 1
  },
  {
    "id": 83,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Lower Extremity for Physiotherapists",
    "description": "",
    "date": "19-1-2025 (Group 4)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4
  },
  {
    "id": 84,
    "title": "Workshop of Ultrasound Intervention (CU Medicine Department of Orthopaedics & Traumatology)",
    "description": "",
    "date": "18-1-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4
  },
  {
    "id": 85,
    "title": "Musculoskeletal Ultrasound Workshop I (Institute of Advanced Allied Health Studies)",
    "description": "",
    "date": "15-1-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 1
  },
  {
    "id": 86,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Upper Extremity for Physiotherapists",
    "description": "",
    "date": "22-12-2024 (Group 9)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 87,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Lower Extremity for Physiotherapists",
    "description": "",
    "date": "8-12-2024 (Group 3)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 88,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Lower Limb",
    "description": "",
    "date": "27-10-2024 (Group 2)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 89,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Lower Limb",
    "description": "",
    "date": "20-10-2024 (Group 1)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 90,
    "title": "Diagnostic Ultrasound for Tradition Chinese Medical Practitioner",
    "description": "(與中醫師分享超聲波造影引導下的針灸)",
    "date": "6-10-2024",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 91,
    "title": "From Head to Toe Ultrasonography at a Glance",
    "description": "",
    "date": "5-10-2024",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4
  },
  {
    "id": 92,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "",
    "date": "29-9-2024 (Group 8)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 93,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "",
    "date": "8-9-2024 (Group 7)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 94,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "The Upper Limb",
    "date": "18-8-2024 (Group 6)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 95,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "",
    "date": "4-8-2024 (Group 5)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4
  },
  {
    "id": 96,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "",
    "date": "21-7-2024 (Group 4)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 97,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "",
    "date": "30-6-2024 (Group 3)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 98,
    "title": "Discussing Diagnostic Ultrasound with the Doctor and Nurse Associations at Caritas Hospital",
    "description": "",
    "date": "20-6-2024",
    "year": 2024,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 1
  },
  {
    "id": 99,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "",
    "date": "26-5-2024 (Group 2)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6
  },
  {
    "id": 100,
    "title": "Presentation on “MSK Ultrasound for Sports Injury Management” at the Annual Asia Pacific Athletic Trainers Society Conference",
    "description": "",
    "date": "19-5-2024",
    "year": 2024,
    "region": "Asia-Pacific",
    "category": "Academic & Institutional",
    "photoCount": 4
  },
  {
    "id": 101,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "",
    "date": "12-5-2024 (Group 1)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4
  },
  {
    "id": 102,
    "title": "Webinar on Musculoskeletal Diagnostic Ultrasound with Malaysia Physiotherapists",
    "description": "",
    "date": "6-4-2024 (9:30am - 12:30pm)",
    "year": 2024,
    "region": "Malaysia",
    "category": "Webinar",
    "photoCount": 2
  },
  {
    "id": 103,
    "title": "MSK Diagnostic Ultrasound 101 for Sports Therapists",
    "description": "",
    "date": "24-3-2024",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4
  },
  {
    "id": 104,
    "title": "Ultrasound Workshop at THEi",
    "description": "",
    "date": "5-2-2024 & 7-2-2024",
    "year": 2024,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 6
  }
];
