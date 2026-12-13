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
  images: string[];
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
    "images": [
      "/images/archive/ev-001-1.jpg",
      "/images/archive/ev-001-2.jpg",
      "/images/archive/ev-001-3.jpg",
      "/images/archive/ev-001-4.jpg"
    ]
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
    "images": [
      "/images/archive/ev-002-1.jpg",
      "/images/archive/ev-002-2.jpg",
      "/images/archive/ev-002-3.jpg"
    ]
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
    "images": [
      "/images/archive/ev-003-1.jpg",
      "/images/archive/ev-003-2.jpg",
      "/images/archive/ev-003-3.jpg",
      "/images/archive/ev-003-4.jpg"
    ]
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
    "images": [
      "/images/archive/ev-004-1.jpg"
    ]
  },
  {
    "id": 5,
    "title": "Upper Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "8-11-2026 (Group 19)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-005-1.jpg",
      "/images/archive/ev-005-2.jpg"
    ]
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
    "images": [
      "/images/archive/ev-006-1.jpg",
      "/images/archive/ev-006-2.jpg",
      "/images/archive/ev-006-3.jpg"
    ]
  },
  {
    "id": 7,
    "title": "Webinar on MSK Ultrasound Hip Sonoanatomy and Pathologies organised by Hong Kong Institute of Musculoskeletal Medicine",
    "description": "",
    "date": "13-10-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Webinar",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-007-1.jpg",
      "/images/archive/ev-007-2.jpg",
      "/images/archive/ev-007-3.jpg"
    ]
  },
  {
    "id": 8,
    "title": "Lower Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "4-10-2026 (Group 12)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-008-1.jpg",
      "/images/archive/ev-008-2.jpg"
    ]
  },
  {
    "id": 9,
    "title": "Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Clinical Practice",
    "description": "This three-day course, comprising 24 contact hours, was organized by the Macau Allied Health Association and Man Ho Bodycare Company Limited. It covered basic ultrasound physics and principles, as well as the relevant anatomy and scanning techniques for the shoulder, elbow, wrist, hip, knee, and ankle.",
    "date": "20 Sept, 11 Oct & 1 Nov 2026",
    "year": 2026,
    "region": "Macau",
    "category": "International",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-009-1.jpg",
      "/images/archive/ev-009-2.jpg",
      "/images/archive/ev-009-3.jpg",
      "/images/archive/ev-009-4.jpg"
    ]
  },
  {
    "id": 10,
    "title": "Dr. Alex Chan MSK Ultrasound Advanced Series: Mastering Knee Structures and Pathologies",
    "description": "",
    "date": "13-9-2026 (Group 4)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-010-1.jpg",
      "/images/archive/ev-010-2.jpg",
      "/images/archive/ev-010-3.jpg"
    ]
  },
  {
    "id": 11,
    "title": "Spine Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "30-8-2026 (Group 3)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-011-1.jpg",
      "/images/archive/ev-011-2.jpg"
    ]
  },
  {
    "id": 12,
    "title": "Beyond The Surface Beneath The Skin: Dissecting the Knee with Musculoskeletal Ultrasound",
    "description": "This was a six-hour workshop with hands-on practice, held at Metropolitan University for HKPC members.",
    "date": "29-8-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-012-1.jpg",
      "/images/archive/ev-012-2.jpg",
      "/images/archive/ev-012-3.jpg",
      "/images/archive/ev-012-4.jpg"
    ]
  },
  {
    "id": 13,
    "title": "Webinar on the Anatomy of Lateral Ankle Sprain organized by the Malaysia Physiotherapy Student Association",
    "description": "",
    "date": "21-8-2026",
    "year": 2026,
    "region": "Malaysia",
    "category": "Webinar",
    "photoCount": 1,
    "images": [
      "/images/archive/ev-013-1.jpg"
    ]
  },
  {
    "id": 14,
    "title": "Anatomy Workshop at Chongqing Medical University (Jinyun Campus)",
    "description": "在重慶醫科大學舉行的解剖工作坊",
    "date": "14 to 16-8-2026",
    "year": 2026,
    "region": "Mainland China",
    "category": "International",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-014-1.jpg",
      "/images/archive/ev-014-2.jpg",
      "/images/archive/ev-014-3.jpg"
    ]
  },
  {
    "id": 15,
    "title": "Spine Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "9-8-2026 (Group 2)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-015-1.jpg",
      "/images/archive/ev-015-2.jpg",
      "/images/archive/ev-015-3.jpg"
    ]
  },
  {
    "id": 16,
    "title": "Spine Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "2-8-2026 (Group 1)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-016-1.jpg",
      "/images/archive/ev-016-2.jpg",
      "/images/archive/ev-016-3.jpg"
    ]
  },
  {
    "id": 17,
    "title": "Upper Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "12-7-2026 (Group 18)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-017-1.jpg",
      "/images/archive/ev-017-2.jpg"
    ]
  },
  {
    "id": 18,
    "title": "Advanced Musculoskeletal Pain Ultrasound and Intervention Symposium with Hands-on Workshop",
    "description": "Dr. Chan was invited as one of the tutors at the workshop held at the Pamela Youde Nethersole Eastern Hospital.",
    "date": "30-6-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-018-1.jpg",
      "/images/archive/ev-018-2.jpg",
      "/images/archive/ev-018-3.jpg"
    ]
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
    "images": [
      "/images/archive/ev-019-1.jpg",
      "/images/archive/ev-019-2.jpg"
    ]
  },
  {
    "id": 20,
    "title": "Webinar on Frozen Shoulder organized by the MSK Ultrasound Committee of the Hong Kong College of Orthopaedic Surgeons and Hong Kong Physiotherapy Association",
    "description": "",
    "date": "20-6-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Webinar",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-020-1.jpg",
      "/images/archive/ev-020-2.jpg"
    ]
  },
  {
    "id": 21,
    "title": "Lower Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "14-6-2026 (Group 11)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-021-1.jpg",
      "/images/archive/ev-021-2.jpg"
    ]
  },
  {
    "id": 22,
    "title": "Applications of Ultrasound in Functional Assessment and Physiotherapy Management of Back Pain",
    "description": "at Multi-Specialty Medical MEGA Conference 2026",
    "date": "6 & 7-6-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-022-1.jpg",
      "/images/archive/ev-022-2.jpg"
    ]
  },
  {
    "id": 23,
    "title": "Dr. Alex Chan MSK Ultrasound Advanced Series: Mastering Ankle Structures and Pathologies",
    "description": "",
    "date": "31-5-2026 (Group 2, Part Two)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 1,
    "images": [
      "/images/archive/ev-023-1.jpg"
    ]
  },
  {
    "id": 24,
    "title": "Speaker for Module MRGO6301: Musculoskeletal Ultrasound in Musculoskeletal Medicine, Rehabilitation and Geriatric Orthopaedics (The Chinese University of Hong Kong)",
    "description": "The module covered ultrasound machine knobology and terminology, selection of ultrasound machines and probes for clinical applications, and the applications of musculoskeletal ultrasound in medicine. It was held at the Orthopaedic Learning Centre, Li Ka Shing Specialist Clinic, Prince of Wales Hospital.",
    "date": "28-5-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 1,
    "images": [
      "/images/archive/ev-024-1.jpg"
    ]
  },
  {
    "id": 25,
    "title": "Clinical and Anatomical Masterclass at Macau Yin Kui Hospital",
    "description": "Inside the Knee: A 360° Clinical and Anatomical Masterclass 16-5- 2026 Inside the Ankle: A 360° Clinical and Anatomical Masterclass",
    "date": "17-5-2026",
    "year": 2026,
    "region": "Macau",
    "category": "International",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-025-1.jpg",
      "/images/archive/ev-025-2.jpg",
      "/images/archive/ev-025-3.jpg"
    ]
  },
  {
    "id": 26,
    "title": "Dr. Alex Chan MSK Ultrasound Advanced Series: Mastering Ankle Structures and Pathologies",
    "description": "",
    "date": "10-5-2026 (Group 2, Part One)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 1,
    "images": [
      "/images/archive/ev-026-1.jpg"
    ]
  },
  {
    "id": 27,
    "title": "Ultrasound Anatomy Course",
    "description": "This course was organized by BODYCARE. The full program consisted of 8 sessions. The contents of this session focused on introduction to the applications of ultrasound in physiotherapy.",
    "date": "8-5-2026 to 3-7-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 1,
    "images": [
      "/images/archive/ev-027-1.jpg"
    ]
  },
  {
    "id": 28,
    "title": "Integrating musculoskeletal ultrasound into physiotherapy practice: advancing clinical reasoning, patient safety, and timely referral to orthopaedic care",
    "description": "This was a guest lecture about musculoskeletal ultrasound at the Hong Kong College of Orthopaedic Surgeons Scientific Meeting 2026 .",
    "date": "2-5-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-028-1.jpg",
      "/images/archive/ev-028-2.jpg",
      "/images/archive/ev-028-3.jpg"
    ]
  },
  {
    "id": 29,
    "title": "The Living Knee: MSK Ultrasound in Physiotherapy Practice",
    "description": "This was a three-hour session organised by the Association of Private Physiotherapists of Hong Kong. It was a comprehensive session combining a focused lecture, live scanning demonstration and Q & A.",
    "date": "27-4-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-029-1.jpg",
      "/images/archive/ev-029-2.jpg"
    ]
  },
  {
    "id": 30,
    "title": "Upper Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "12-4-2026 (Group 17)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-030-1.jpg",
      "/images/archive/ev-030-2.jpg",
      "/images/archive/ev-030-3.jpg"
    ]
  },
  {
    "id": 31,
    "title": "Webinar on Common Elbow Disorders – Role of Ultrasound, Surgery and Physiotherapists",
    "description": "This webinar was organized by the Musculoskeletal Ultrasound Committee of the Hong Kong College of Orthopaedic Surgeons and Hong Kong Physiotherapy Association.",
    "date": "11-4-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Webinar",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-031-1.jpg",
      "/images/archive/ev-031-2.jpg",
      "/images/archive/ev-031-3.jpg",
      "/images/archive/ev-031-4.jpg"
    ]
  },
  {
    "id": 32,
    "title": "Anatomy Workshop at Chongqing Medical University (Jinyun Campus)",
    "description": "在重慶醫科大學舉行的解剖工作坊",
    "date": "4 to 6-4-2026",
    "year": 2026,
    "region": "Mainland China",
    "category": "International",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-032-1.jpg",
      "/images/archive/ev-032-2.jpg"
    ]
  },
  {
    "id": 33,
    "title": "Lower Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "22-3-2026 (Group 10)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-033-1.jpg",
      "/images/archive/ev-033-2.jpg",
      "/images/archive/ev-033-3.jpg",
      "/images/archive/ev-033-4.jpg"
    ]
  },
  {
    "id": 34,
    "title": "Martinoli Masters-3 MSK Ultrasound of the Distal Lower Extremity",
    "description": "",
    "date": "13 to 15-3-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-034-1.jpg",
      "/images/archive/ev-034-2.jpg",
      "/images/archive/ev-034-3.jpg",
      "/images/archive/ev-034-4.jpg"
    ]
  },
  {
    "id": 35,
    "title": "Sonoanatomy and Sonopathologies of Elbow, Wrist and Finger",
    "description": "Zoom talk for Hong Kong Institute of Musculoskeletal Medicine (香港肌骼醫學研究中心)",
    "date": "10-3-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Webinar",
    "photoCount": 1,
    "images": [
      "/images/archive/ev-035-1.jpg"
    ]
  },
  {
    "id": 36,
    "title": "Dr. Alex Chan MSK Ultrasound Advanced Series: Mastering Ankle Structures and Pathologies",
    "description": "",
    "date": "8-3-2026 (Group 1)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-036-1.jpg",
      "/images/archive/ev-036-2.jpg",
      "/images/archive/ev-036-3.jpg"
    ]
  },
  {
    "id": 37,
    "title": "Dr. Alex Chan MSK Ultrasound Advanced Series: Mastering Knee Structures and Pathologies",
    "description": "",
    "date": "1-3-2026 (Group 3)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-037-1.jpg",
      "/images/archive/ev-037-2.jpg",
      "/images/archive/ev-037-3.jpg",
      "/images/archive/ev-037-4.jpg"
    ]
  },
  {
    "id": 38,
    "title": "Musculoskeletal Ultrasound Workshop (Anatomy and Common Pathology in Geriatric Population)",
    "description": "One day training for physiotherapists at the Hong Kong Family Welfare Society Centre",
    "date": "25-2-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-038-1.jpg",
      "/images/archive/ev-038-2.jpg",
      "/images/archive/ev-038-3.jpg",
      "/images/archive/ev-038-4.jpg"
    ]
  },
  {
    "id": 39,
    "title": "Upper Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "1-2-2026 (Group 16)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-039-1.jpg",
      "/images/archive/ev-039-2.jpg",
      "/images/archive/ev-039-3.jpg"
    ]
  },
  {
    "id": 40,
    "title": "Anatomy Workshop at Chongqing Medical University (Jinyun Campus)",
    "description": "在重慶醫科大學舉行的解剖工作坊",
    "date": "23 to 25-1-2026",
    "year": 2026,
    "region": "Mainland China",
    "category": "International",
    "photoCount": 1,
    "images": [
      "/images/archive/ev-040-1.jpg"
    ]
  },
  {
    "id": 41,
    "title": "上肢組織及結構超聲波顯影診斷技術培訓課程",
    "description": "這是為循道衛理楊震社會服務處提供的物理治療師(一天)培訓課程。",
    "date": "15-1-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-041-1.jpg",
      "/images/archive/ev-041-2.jpg",
      "/images/archive/ev-041-3.jpg"
    ]
  },
  {
    "id": 42,
    "title": "Advanced Knee Anatomy & Clinical Examination Workshop",
    "description": "This was a 7 hours face-to-face and hands-on training held at the Thei Chai Wan Campus. This course focusing on developing a deep, layer-by-layer understanding of the knee as a functional system linking morphology to movement and pathology.",
    "date": "12 & 16-1-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-042-1.jpg",
      "/images/archive/ev-042-2.jpg"
    ]
  },
  {
    "id": 43,
    "title": "Lower Limb Ultrasound-Guided Dry Needling Foundation Workshop",
    "description": "",
    "date": "11-1-2026 (Group 4)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-043-1.jpg",
      "/images/archive/ev-043-2.jpg",
      "/images/archive/ev-043-3.jpg",
      "/images/archive/ev-043-4.jpg"
    ]
  },
  {
    "id": 44,
    "title": "Upper Limb Ultrasound with an Orthopaedic and Rheumatology Perspective",
    "description": "Alex was one of the speakers at the Upper Limb MSK Ultrasound Workshop held at the School of Clinical Medicine Department of Orthopaedics & Traumatology (HKU).",
    "date": "10-1-2026",
    "year": 2026,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-044-1.jpg",
      "/images/archive/ev-044-2.jpg",
      "/images/archive/ev-044-3.jpg"
    ]
  },
  {
    "id": 45,
    "title": "Lower Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "4-1-2026 (Group 9)",
    "year": 2026,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-045-1.jpg",
      "/images/archive/ev-045-2.jpg",
      "/images/archive/ev-045-3.jpg"
    ]
  },
  {
    "id": 46,
    "title": "「結構思維」與「功能思維」會帶來甚麼不同？ 分享會",
    "description": "這昰由PerformanceFix 聯同Dr Alex Chan 舉辦的深度分享會，形式包括主題講座、現場示範及問答環節，內容為從兩個不同的角度了解身體的變化與疼痛的發生。 Alex分享的部份以超聲波為核心，展示「結構」與「功能」的互動，以視覺化評估讓檢查從「感覺」變得「可視化」，讓出席者了解「結構變化」與「動態表現」之間的關聯。",
    "date": "28-12-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-046-1.jpg",
      "/images/archive/ev-046-2.jpg"
    ]
  },
  {
    "id": 47,
    "title": "Upper Limb Musculoskeletal Ultrasound Foundation: Applied Anatomy for Guiding Physiotherapy Practice",
    "description": "",
    "date": "21-12-2025 (Group 15)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-047-1.jpg",
      "/images/archive/ev-047-2.jpg"
    ]
  },
  {
    "id": 48,
    "title": "超越觸診：以視覺化角度進行功能性診斷 – 讓超聲波成為運動的聽診器 講座暨工作坊",
    "description": "受 TISHI 台灣跨領域運動健康協會 邀請，到台北在協會的年會上擔任演講者並親自帶領實習環節。",
    "date": "14-12-2025",
    "year": 2025,
    "region": "Taiwan",
    "category": "International",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-048-1.jpg",
      "/images/archive/ev-048-2.jpg",
      "/images/archive/ev-048-3.jpg",
      "/images/archive/ev-048-4.jpg"
    ]
  },
  {
    "id": 49,
    "title": "超聲波在運動創傷與物理治療中的應用 主題講座",
    "description": "受 台灣運動醫學學會 (Sports Medicine Association R.O.C.) 邀請到台北作主題分享。",
    "date": "13-12-2025",
    "year": 2025,
    "region": "Taiwan",
    "category": "International",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-049-1.jpg",
      "/images/archive/ev-049-2.jpg",
      "/images/archive/ev-049-3.jpg",
      "/images/archive/ev-049-4.jpg"
    ]
  },
  {
    "id": 50,
    "title": "Beyond Palpation: A Visual Approach to Functional Assessment – Ultrasound as a Stethoscope for Movement",
    "description": "Alex was one of the speakers at the 2025-2026 Fellowship in Intervention Pain Medicine. This was a three-day conference held at the Korea University (College of Medicine).",
    "date": "28 to 30-11-2025",
    "year": 2025,
    "region": "Korea",
    "category": "International",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-050-1.jpg",
      "/images/archive/ev-050-2.jpg",
      "/images/archive/ev-050-3.jpg"
    ]
  },
  {
    "id": 51,
    "title": "香港中醫骨傷學會 超聲波引導乾針治療講座",
    "description": "",
    "date": "23-11-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 1,
    "images": [
      "/images/archive/ev-051-1.jpg"
    ]
  },
  {
    "id": 52,
    "title": "MSK Ultrasound Advanced Series 1: Mastering Knee Structures and Pathologies",
    "description": "",
    "date": "9-11-2025 (Group 2)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-052-1.jpg",
      "/images/archive/ev-052-2.jpg",
      "/images/archive/ev-052-3.jpg",
      "/images/archive/ev-052-4.jpg",
      "/images/archive/ev-052-5.jpg",
      "/images/archive/ev-052-6.jpg"
    ]
  },
  {
    "id": 53,
    "title": "Upper Limb Foundation for Physiotherapist",
    "description": "",
    "date": "19-10-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-053-1.jpg",
      "/images/archive/ev-053-2.jpg"
    ]
  },
  {
    "id": 54,
    "title": "MSK Ultrasound Advanced Series 1: Mastering Knee Structures and Pathologies",
    "description": "",
    "date": "12-10-2025 (Group 1)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-054-1.jpg",
      "/images/archive/ev-054-2.jpg",
      "/images/archive/ev-054-3.jpg",
      "/images/archive/ev-054-4.jpg",
      "/images/archive/ev-054-5.jpg",
      "/images/archive/ev-054-6.jpg"
    ]
  },
  {
    "id": 55,
    "title": "Upper Limb Musculoskeletal Ultrasound Fundation for Physiotherapists",
    "description": "",
    "date": "28-9-2025 (Group 14)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-055-1.jpg",
      "/images/archive/ev-055-2.jpg",
      "/images/archive/ev-055-3.jpg",
      "/images/archive/ev-055-4.jpg",
      "/images/archive/ev-055-5.jpg",
      "/images/archive/ev-055-6.jpg"
    ]
  },
  {
    "id": 56,
    "title": "Lower Limb Musculoskeletal Ultrasound Foundation for Physiotherapists",
    "description": "",
    "date": "31-8-2025 (Group 8)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-056-1.jpg",
      "/images/archive/ev-056-2.jpg",
      "/images/archive/ev-056-3.jpg",
      "/images/archive/ev-056-4.jpg",
      "/images/archive/ev-056-5.jpg",
      "/images/archive/ev-056-6.jpg"
    ]
  },
  {
    "id": 57,
    "title": "Upper Limb Musculoskeletal Ultrasound Foundation",
    "description": "",
    "date": "17-8-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-057-1.jpg",
      "/images/archive/ev-057-2.jpg",
      "/images/archive/ev-057-3.jpg",
      "/images/archive/ev-057-4.jpg",
      "/images/archive/ev-057-5.jpg",
      "/images/archive/ev-057-6.jpg"
    ]
  },
  {
    "id": 58,
    "title": "HKPA MSK Knee & Ankle Ultrasound Workshop",
    "description": "This workshop was organized by HKPA 香港物理治療學會. It included 2.5 hours of lecture about knee and ankle anatomy and 2 hours of hands-on practical training session.",
    "date": "10-8-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-058-1.jpg",
      "/images/archive/ev-058-2.jpg",
      "/images/archive/ev-058-3.jpg",
      "/images/archive/ev-058-4.jpg"
    ]
  },
  {
    "id": 59,
    "title": "Beyond the Surface, Beneath the Skin: A Journey into Musculoskeletal Ultrasound in Physiotherapy Perspective",
    "description": "This was a 4 hours Musculoskeletal Ultrasound Lecture organized by The Hong Kong Physiotherapy Association (HKPA), in collaboration with Pacific Medical Systems Ltd. and Department of Rehabilitation Sciences of The Hong Kong Polytechnic University and was held at the The Hong Kong Polytechnic University.",
    "date": "10-8-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 8,
    "images": [
      "/images/archive/ev-059-1.jpg",
      "/images/archive/ev-059-2.jpg",
      "/images/archive/ev-059-3.jpg",
      "/images/archive/ev-059-4.jpg",
      "/images/archive/ev-059-5.jpg",
      "/images/archive/ev-059-6.jpg",
      "/images/archive/ev-059-7.jpg",
      "/images/archive/ev-059-8.jpg"
    ]
  },
  {
    "id": 60,
    "title": "Upper Limb Musculoskeletal Ultrasound Fundation for Physiotherapists",
    "description": "",
    "date": "3-8-2025 (Group 13)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-060-1.jpg",
      "/images/archive/ev-060-2.jpg",
      "/images/archive/ev-060-3.jpg",
      "/images/archive/ev-060-4.jpg"
    ]
  },
  {
    "id": 61,
    "title": "Musculoskeletal Cadaver Dissection Workshop at National Chi Nan University (國立暨南大學大體解剖工作坊)",
    "description": "This workshop was jointly held by our academy and the Fukuzawa Acupotomology Research Institute and was held in National Chi Nan University (Guangzhou).",
    "date": "25 to 27-7-2025",
    "year": 2025,
    "region": "Mainland China",
    "category": "International",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-061-1.jpg",
      "/images/archive/ev-061-2.jpg",
      "/images/archive/ev-061-3.jpg",
      "/images/archive/ev-061-4.jpg"
    ]
  },
  {
    "id": 62,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Lower Extremity for Physiotherapists",
    "description": "",
    "date": "13-7-2025 (Group 7)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-062-1.jpg",
      "/images/archive/ev-062-2.jpg",
      "/images/archive/ev-062-3.jpg",
      "/images/archive/ev-062-4.jpg"
    ]
  },
  {
    "id": 63,
    "title": "Lower Limb Ultrasound-Guided Dry Needling Foundation Workshop",
    "description": "",
    "date": "29-6-2025 (Group 3)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-063-1.jpg",
      "/images/archive/ev-063-2.jpg",
      "/images/archive/ev-063-3.jpg",
      "/images/archive/ev-063-4.jpg",
      "/images/archive/ev-063-5.jpg",
      "/images/archive/ev-063-6.jpg"
    ]
  },
  {
    "id": 64,
    "title": "Beyond the Surface, Beneath the Skin: Musculoskeletal Ultrasound in Physiotherapy Perspective & Ultrasound-Guided Interventions",
    "description": "This was a zoom symposium organized by HKPA (香港物理治療學會) and Pacific Medical Systems. It was a tremendous honor to participate as a speaker in the symposium. Over 1,500 physiotherapists registered and ultimately more than 600 fellow professionals enthusiastically attended. During my presentation, I highlighted the clinical application of musculoskeletal ultrasound in physiotherapy, with a particular focus on the clinical practice and demonstrated efficacy of Ultrasound-guided Dry Needling.",
    "date": "26-6-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Webinar",
    "photoCount": 1,
    "images": [
      "/images/archive/ev-064-1.jpg"
    ]
  },
  {
    "id": 65,
    "title": "MSK Ultrasound Adventure (An Interactive Workshop for Physio Students) organised by Hong Kong Physiotherapy Concern",
    "description": "",
    "date": "7-6-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 8,
    "images": [
      "/images/archive/ev-065-1.jpg",
      "/images/archive/ev-065-2.jpg",
      "/images/archive/ev-065-3.jpg",
      "/images/archive/ev-065-4.jpg",
      "/images/archive/ev-065-5.jpg",
      "/images/archive/ev-065-6.jpg",
      "/images/archive/ev-065-7.jpg",
      "/images/archive/ev-065-8.jpg"
    ]
  },
  {
    "id": 66,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Upper Extremity for Physiotherapists",
    "description": "",
    "date": "1-6-2025 (Group 12)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-066-1.jpg",
      "/images/archive/ev-066-2.jpg",
      "/images/archive/ev-066-3.jpg",
      "/images/archive/ev-066-4.jpg",
      "/images/archive/ev-066-5.jpg",
      "/images/archive/ev-066-6.jpg"
    ]
  },
  {
    "id": 67,
    "title": "Hands-on Workshop on Portable Diagnostic Ultrasound for Upper Limb Physiotherapy",
    "description": "",
    "date": "25-5-2025 (Group 2)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 1,
    "images": [
      "/images/archive/ev-067-1.jpg"
    ]
  },
  {
    "id": 68,
    "title": "Sonoanatomical Insights: Ultrasound-Guided Intervention for Upper Trapezius and Calf Muscles (Zoom Lecture)",
    "description": "",
    "date": "21-5-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Webinar",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-068-1.jpg",
      "/images/archive/ev-068-2.jpg",
      "/images/archive/ev-068-3.jpg",
      "/images/archive/ev-068-4.jpg"
    ]
  },
  {
    "id": 69,
    "title": "Speaker for MSc in Musculoskeletal Medicine, Rehabilitation and Geriatric Orthopaedics held by the Department of Orthopaedics & Traumatology, The Chinese University of Hong Kong.",
    "description": "",
    "date": "19-5-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-069-1.jpg",
      "/images/archive/ev-069-2.jpg"
    ]
  },
  {
    "id": 70,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Lower Extremity for Physiotherapists",
    "description": "",
    "date": "18-5-2025 (Group 6)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-070-1.jpg",
      "/images/archive/ev-070-2.jpg",
      "/images/archive/ev-070-3.jpg",
      "/images/archive/ev-070-4.jpg"
    ]
  },
  {
    "id": 71,
    "title": "Lower Limb Ultrasound-Guided Dry Needling Foundation Workshop",
    "description": "",
    "date": "27-4-2025 (Group 2)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 8,
    "images": [
      "/images/archive/ev-071-1.jpg",
      "/images/archive/ev-071-2.jpg",
      "/images/archive/ev-071-3.jpg",
      "/images/archive/ev-071-4.jpg",
      "/images/archive/ev-071-5.jpg",
      "/images/archive/ev-071-6.jpg",
      "/images/archive/ev-071-7.jpg",
      "/images/archive/ev-071-8.jpg"
    ]
  },
  {
    "id": 72,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Upper Extremity for Physiotherapists",
    "description": "",
    "date": "13-4-2025 (Group 11)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-072-1.jpg",
      "/images/archive/ev-072-2.jpg",
      "/images/archive/ev-072-3.jpg",
      "/images/archive/ev-072-4.jpg",
      "/images/archive/ev-072-5.jpg",
      "/images/archive/ev-072-6.jpg"
    ]
  },
  {
    "id": 73,
    "title": "The Hong Kong College of Orthopaedic Surgeons Scientific Meeting",
    "description": "Topic: Application of MSK USG in Physiotherapy Perspective .",
    "date": "6-4-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-073-1.jpg",
      "/images/archive/ev-073-2.jpg",
      "/images/archive/ev-073-3.jpg"
    ]
  },
  {
    "id": 74,
    "title": "Musculoskeletal Cadaver Dissection Workshop (大體精細解剖課程)",
    "description": "This workshop was jointly held by our academy and the Fukuzawa Acupotomology Research Institute and was held in Jinan University (Guangzhou).",
    "date": "28 to 30-3-2025",
    "year": 2025,
    "region": "Mainland China",
    "category": "International",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-074-1.jpg",
      "/images/archive/ev-074-2.jpg",
      "/images/archive/ev-074-3.jpg",
      "/images/archive/ev-074-4.jpg"
    ]
  },
  {
    "id": 75,
    "title": "Sharing at Point-of-care Ultrasound 101 (中醫 超聲波 基礎課程) held by the University of Hong Kong Bachelor of Chinese Medicine (Full-time) Alumni Association",
    "description": "",
    "date": "9-3-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-075-1.jpg",
      "/images/archive/ev-075-2.jpg"
    ]
  },
  {
    "id": 76,
    "title": "Speaker at the Department of Rehabilitation Science of the Hong Kong Polytechnic University on Physiotherapy Diagnosis and Management on Sports Shoulder Injuries",
    "description": "",
    "date": "8-3-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 3,
    "images": [
      "/images/archive/ev-076-1.jpg",
      "/images/archive/ev-076-2.jpg",
      "/images/archive/ev-076-3.jpg"
    ]
  },
  {
    "id": 77,
    "title": "Lower Limb Ultrasound-Guided Dry Needling Foundation Workshop",
    "description": "",
    "date": "2-3-2025 (Group 1)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-077-1.jpg",
      "/images/archive/ev-077-2.jpg",
      "/images/archive/ev-077-3.jpg",
      "/images/archive/ev-077-4.jpg"
    ]
  },
  {
    "id": 78,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Lower Extremity for Physiotherapists",
    "description": "",
    "date": "23-2-2025 (Group 5)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 8,
    "images": [
      "/images/archive/ev-078-1.jpg",
      "/images/archive/ev-078-2.jpg",
      "/images/archive/ev-078-3.jpg",
      "/images/archive/ev-078-4.jpg",
      "/images/archive/ev-078-5.jpg",
      "/images/archive/ev-078-6.jpg",
      "/images/archive/ev-078-7.jpg",
      "/images/archive/ev-078-8.jpg"
    ]
  },
  {
    "id": 79,
    "title": "Sharing at the 18th Annual Symposium of the Hong Kong Society for Hand Therapy",
    "description": "",
    "date": "22-2-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 1,
    "images": [
      "/images/archive/ev-079-1.jpg"
    ]
  },
  {
    "id": 80,
    "title": "Hands-on Workshop on Portable Diagnostic Ultrasound for Upper Limb Physiotherapy",
    "description": "",
    "date": "16-2-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-080-1.jpg",
      "/images/archive/ev-080-2.jpg",
      "/images/archive/ev-080-3.jpg",
      "/images/archive/ev-080-4.jpg",
      "/images/archive/ev-080-5.jpg",
      "/images/archive/ev-080-6.jpg"
    ]
  },
  {
    "id": 81,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Upper Extremity for Physiotherapists",
    "description": "",
    "date": "26-1-2025 (Group 10)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-081-1.jpg",
      "/images/archive/ev-081-2.jpg"
    ]
  },
  {
    "id": 82,
    "title": "Musculoskeletal Ultrasound Workshop II (Institute of Advanced Allied Health Studies)",
    "description": "",
    "date": "22-1-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 1,
    "images": [
      "/images/archive/ev-082-1.jpg"
    ]
  },
  {
    "id": 83,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Lower Extremity for Physiotherapists",
    "description": "",
    "date": "19-1-2025 (Group 4)",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-083-1.jpg",
      "/images/archive/ev-083-2.jpg",
      "/images/archive/ev-083-3.jpg",
      "/images/archive/ev-083-4.jpg"
    ]
  },
  {
    "id": 84,
    "title": "Workshop of Ultrasound Intervention (CU Medicine Department of Orthopaedics & Traumatology)",
    "description": "",
    "date": "18-1-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-084-1.jpg",
      "/images/archive/ev-084-2.jpg",
      "/images/archive/ev-084-3.jpg",
      "/images/archive/ev-084-4.jpg"
    ]
  },
  {
    "id": 85,
    "title": "Musculoskeletal Ultrasound Workshop I (Institute of Advanced Allied Health Studies)",
    "description": "",
    "date": "15-1-2025",
    "year": 2025,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 1,
    "images": [
      "/images/archive/ev-085-1.jpg"
    ]
  },
  {
    "id": 86,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Upper Extremity for Physiotherapists",
    "description": "",
    "date": "22-12-2024 (Group 9)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-086-1.jpg",
      "/images/archive/ev-086-2.jpg",
      "/images/archive/ev-086-3.jpg",
      "/images/archive/ev-086-4.jpg",
      "/images/archive/ev-086-5.jpg",
      "/images/archive/ev-086-6.jpg"
    ]
  },
  {
    "id": 87,
    "title": "Fundamentals of Musculoskeletal Ultrasound in the Lower Extremity for Physiotherapists",
    "description": "",
    "date": "8-12-2024 (Group 3)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-087-1.jpg",
      "/images/archive/ev-087-2.jpg",
      "/images/archive/ev-087-3.jpg",
      "/images/archive/ev-087-4.jpg",
      "/images/archive/ev-087-5.jpg",
      "/images/archive/ev-087-6.jpg"
    ]
  },
  {
    "id": 88,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Lower Limb",
    "description": "",
    "date": "27-10-2024 (Group 2)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-088-1.jpg",
      "/images/archive/ev-088-2.jpg",
      "/images/archive/ev-088-3.jpg",
      "/images/archive/ev-088-4.jpg",
      "/images/archive/ev-088-5.jpg",
      "/images/archive/ev-088-6.jpg"
    ]
  },
  {
    "id": 89,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Lower Limb",
    "description": "",
    "date": "20-10-2024 (Group 1)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-089-1.jpg",
      "/images/archive/ev-089-2.jpg",
      "/images/archive/ev-089-3.jpg",
      "/images/archive/ev-089-4.jpg",
      "/images/archive/ev-089-5.jpg",
      "/images/archive/ev-089-6.jpg"
    ]
  },
  {
    "id": 90,
    "title": "Diagnostic Ultrasound for Tradition Chinese Medical Practitioner",
    "description": "(與中醫師分享超聲波造影引導下的針灸)",
    "date": "6-10-2024",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-090-1.jpg",
      "/images/archive/ev-090-2.jpg",
      "/images/archive/ev-090-3.jpg",
      "/images/archive/ev-090-4.jpg",
      "/images/archive/ev-090-5.jpg",
      "/images/archive/ev-090-6.jpg"
    ]
  },
  {
    "id": 91,
    "title": "From Head to Toe Ultrasonography at a Glance",
    "description": "",
    "date": "5-10-2024",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-091-1.jpg",
      "/images/archive/ev-091-2.jpg",
      "/images/archive/ev-091-3.jpg",
      "/images/archive/ev-091-4.jpg"
    ]
  },
  {
    "id": 92,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "",
    "date": "29-9-2024 (Group 8)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-092-1.jpg",
      "/images/archive/ev-092-2.jpg",
      "/images/archive/ev-092-3.jpg",
      "/images/archive/ev-092-4.jpg",
      "/images/archive/ev-092-5.jpg",
      "/images/archive/ev-092-6.jpg"
    ]
  },
  {
    "id": 93,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "",
    "date": "8-9-2024 (Group 7)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-093-1.jpg",
      "/images/archive/ev-093-2.jpg",
      "/images/archive/ev-093-3.jpg",
      "/images/archive/ev-093-4.jpg",
      "/images/archive/ev-093-5.jpg",
      "/images/archive/ev-093-6.jpg"
    ]
  },
  {
    "id": 94,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "The Upper Limb",
    "date": "18-8-2024 (Group 6)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-094-1.jpg",
      "/images/archive/ev-094-2.jpg",
      "/images/archive/ev-094-3.jpg",
      "/images/archive/ev-094-4.jpg",
      "/images/archive/ev-094-5.jpg",
      "/images/archive/ev-094-6.jpg"
    ]
  },
  {
    "id": 95,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "",
    "date": "4-8-2024 (Group 5)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-095-1.jpg",
      "/images/archive/ev-095-2.jpg",
      "/images/archive/ev-095-3.jpg",
      "/images/archive/ev-095-4.jpg"
    ]
  },
  {
    "id": 96,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "",
    "date": "21-7-2024 (Group 4)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-096-1.jpg",
      "/images/archive/ev-096-2.jpg",
      "/images/archive/ev-096-3.jpg",
      "/images/archive/ev-096-4.jpg",
      "/images/archive/ev-096-5.jpg",
      "/images/archive/ev-096-6.jpg"
    ]
  },
  {
    "id": 97,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "",
    "date": "30-6-2024 (Group 3)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-097-1.jpg",
      "/images/archive/ev-097-2.jpg",
      "/images/archive/ev-097-3.jpg",
      "/images/archive/ev-097-4.jpg",
      "/images/archive/ev-097-5.jpg",
      "/images/archive/ev-097-6.jpg"
    ]
  },
  {
    "id": 98,
    "title": "Discussing Diagnostic Ultrasound with the Doctor and Nurse Associations at Caritas Hospital",
    "description": "",
    "date": "20-6-2024",
    "year": 2024,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 1,
    "images": [
      "/images/archive/ev-098-1.jpg"
    ]
  },
  {
    "id": 99,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "",
    "date": "26-5-2024 (Group 2)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-099-1.jpg",
      "/images/archive/ev-099-2.jpg",
      "/images/archive/ev-099-3.jpg",
      "/images/archive/ev-099-4.jpg",
      "/images/archive/ev-099-5.jpg",
      "/images/archive/ev-099-6.jpg"
    ]
  },
  {
    "id": 100,
    "title": "Presentation on “MSK Ultrasound for Sports Injury Management” at the Annual Asia Pacific Athletic Trainers Society Conference",
    "description": "",
    "date": "19-5-2024",
    "year": 2024,
    "region": "Asia-Pacific",
    "category": "Academic & Institutional",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-100-1.jpg",
      "/images/archive/ev-100-2.jpg",
      "/images/archive/ev-100-3.jpg",
      "/images/archive/ev-100-4.jpg"
    ]
  },
  {
    "id": 101,
    "title": "Musculoskeletal Ultrasound 101 for Physiotherapists: The Upper Limb",
    "description": "",
    "date": "12-5-2024 (Group 1)",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-101-1.jpg",
      "/images/archive/ev-101-2.jpg",
      "/images/archive/ev-101-3.jpg",
      "/images/archive/ev-101-4.jpg"
    ]
  },
  {
    "id": 102,
    "title": "Webinar on Musculoskeletal Diagnostic Ultrasound with Malaysia Physiotherapists",
    "description": "",
    "date": "6-4-2024 (9:30am - 12:30pm)",
    "year": 2024,
    "region": "Malaysia",
    "category": "Webinar",
    "photoCount": 2,
    "images": [
      "/images/archive/ev-102-1.jpg",
      "/images/archive/ev-102-2.jpg"
    ]
  },
  {
    "id": 103,
    "title": "MSK Diagnostic Ultrasound 101 for Sports Therapists",
    "description": "",
    "date": "24-3-2024",
    "year": 2024,
    "region": "Hong Kong",
    "category": "AADUM Course",
    "photoCount": 4,
    "images": [
      "/images/archive/ev-103-1.jpg",
      "/images/archive/ev-103-2.jpg",
      "/images/archive/ev-103-3.jpg",
      "/images/archive/ev-103-4.jpg"
    ]
  },
  {
    "id": 104,
    "title": "Ultrasound Workshop at THEi",
    "description": "",
    "date": "5-2-2024 & 7-2-2024",
    "year": 2024,
    "region": "Hong Kong",
    "category": "Academic & Institutional",
    "photoCount": 6,
    "images": [
      "/images/archive/ev-104-1.jpg",
      "/images/archive/ev-104-2.jpg",
      "/images/archive/ev-104-3.jpg",
      "/images/archive/ev-104-4.jpg",
      "/images/archive/ev-104-5.jpg",
      "/images/archive/ev-104-6.jpg"
    ]
  }
];
