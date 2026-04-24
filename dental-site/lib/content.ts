/**
 * Single source of truth for marketing copy.
 * Replace placeholders (phone, address, names, photos) before launch.
 */

export const site = {
  name: "Lumen Dental Studio",
  tagline: "Precision care. Calm experience.",
  description:
    "A modern dental practice focused on minimally invasive care, clear communication, and a studio-calm visit.",
  phone: "(555) 014-2200",
  phoneHref: "tel:+15550142200",
  email: "hello@lumendental.example",
  address: {
    line1: "1204 Mercer Street",
    city: "Austin",
    region: "TX",
    postal: "78704",
  },
  hours: [
    { day: "Monday – Thursday", hours: "8:00a – 5:30p" },
    { day: "Friday", hours: "8:00a – 2:00p" },
    { day: "Saturday – Sunday", hours: "Closed" },
  ],
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3445.6!2d-97.7431!3d30.2672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDE2JzAyLjAiTiA5N8KwNDQnMzUuMiJX!5e0!3m2!1sen!2sus!4v1",
  stats: [
    { label: "Patients welcomed", value: "12k+" },
    { label: "Years in practice", value: "18" },
    { label: "Google rating", value: "4.9" },
  ],
} as const;

export type ServiceId =
  | "cleaning"
  | "whitening"
  | "veneers"
  | "implants"
  | "invisalign"
  | "emergency"
  | "pediatric";

export type Service = {
  id: ServiceId;
  title: string;
  short: string;
  description: string;
  duration: string;
  accent?: "mint" | "ink" | "sand";
};

export const services: Service[] = [
  {
    id: "cleaning",
    title: "Preventive cleanings",
    short: "Gentle hygiene, guided home care.",
    description:
      "Thorough exams, digital imaging when needed, and hygiene visits tuned to sensitivity. We prioritize education so you leave confident—not rushed.",
    duration: "45–60 min",
    accent: "mint",
  },
  {
    id: "whitening",
    title: "Whitening",
    short: "Even brightness without gimmicks.",
    description:
      "In-office boost or take-home trays with a plan that protects enamel. We set expectations up front so results feel natural, not fluorescent.",
    duration: "60–90 min",
    accent: "sand",
  },
  {
    id: "veneers",
    title: "Veneers",
    short: "Refined shape, lifelike translucency.",
    description:
      "Smile design with mock-ups and conservative prep when appropriate. We obsess over margins, texture, and how light moves across teeth.",
    duration: "2 visits",
    accent: "ink",
  },
  {
    id: "implants",
    title: "Implants",
    short: "Stable chewing, long-term planning.",
    description:
      "Guided workflows, clear timelines, and transparent options. We coordinate restorative planning so the final tooth feels like yours.",
    duration: "Varies",
    accent: "mint",
  },
  {
    id: "invisalign",
    title: "Invisalign",
    short: "Clear aligners with tight oversight.",
    description:
      "Progress checks on a predictable cadence, attachments placed with intention, and refinements planned proactively—not as an afterthought.",
    duration: "6–18 mo",
    accent: "sand",
  },
  {
    id: "emergency",
    title: "Emergency care",
    short: "Same-day triage when you need it.",
    description:
      "Cracked teeth, swelling, or trauma—we reserve capacity for urgent cases and will walk you through immediate stabilization steps.",
    duration: "Same day",
    accent: "ink",
  },
  {
    id: "pediatric",
    title: "Pediatric visits",
    short: "Kid-paced, parent-transparent.",
    description:
      "Tell-show-do coaching, low-stress pacing, and early interceptive guidance. We celebrate small wins and keep guardians in the loop.",
    duration: "30–45 min",
    accent: "mint",
  },
];

export function getServiceById(id: ServiceId): Service | undefined {
  return services.find((s) => s.id === id);
}

/** World-space anchors on the procedural tooth (tuned visually). */
export const toothHotspots: {
  id: ServiceId;
  label: string;
  position: [number, number, number];
}[] = [
  { id: "whitening", label: "Whitening", position: [0.42, 0.55, 0.28] },
  { id: "implants", label: "Implants", position: [-0.48, -0.35, 0.22] },
  { id: "invisalign", label: "Invisalign", position: [0.05, 0.12, 0.62] },
  { id: "cleaning", label: "Cleanings", position: [0.55, -0.05, -0.28] },
];

export const team = [
  {
    name: "Dr. Amara Ellis",
    role: "Founder · Prosthodontics",
    bio: "Trained for complex restorative cases; obsessed with occlusion and comfort.",
    image: "https://picsum.photos/seed/lumen-dentist-1/640/800",
  },
  {
    name: "Dr. Leo Park",
    role: "General & Cosmetic",
    bio: "Minimal-prep aesthetics, clear aligners, and anxiety-friendly pacing.",
    image: "https://picsum.photos/seed/lumen-dentist-2/640/800",
  },
];

export const values = [
  {
    title: "Evidence-led",
    body: "We recommend what we’d choose for family—no upsells, no mystery fees.",
  },
  {
    title: "Sensorial calm",
    body: "Noise-canceling cues, warm lighting, and unhurried chair time.",
  },
  {
    title: "Digital clarity",
    body: "Co-diagnosis on screen so you always see what we see.",
  },
];

export const testimonials = [
  {
    quote:
      "The cleanest dental experience I’ve had—feels closer to a spa than a clinic.",
    author: "Morgan K.",
    role: "Designer",
  },
  {
    quote:
      "They explained every option without pressure. My veneers look impossibly natural.",
    author: "Priya S.",
    role: "Product lead",
  },
  {
    quote:
      "Emergency visit same day. Zero judgment, total clarity on next steps.",
    author: "Jordan L.",
    role: "Teacher",
  },
  {
    quote:
      "Our kids actually ask when the dentist is. That’s witchcraft.",
    author: "The Reyes family",
    role: "Patients since 2021",
  },
];

export const faq = [
  {
    q: "Do you take insurance?",
    a: "We work with most major PPO plans and can provide a pretreatment estimate. This demo site uses placeholder copy—confirm networks before launch.",
  },
  {
    q: "Is sedation available?",
    a: "We offer nitrous and oral conscious sedation for qualifying cases. Medical review required.",
  },
  {
    q: "What should new patients bring?",
    a: "Insurance card, ID, a list of medications, and prior X-rays if you have them (we can request records too).",
  },
  {
    q: "How do I handle a dental emergency?",
    a: "Call the office number; after hours, our voicemail routes to triage instructions. Demo: no live line is connected.",
  },
];

export const patientSteps = [
  {
    title: "Book online or call",
    body: "Pick a time that fits. We’ll confirm and send intake links.",
  },
  {
    title: "Digital forms",
    body: "Complete health history securely before you arrive.",
  },
  {
    title: "Co-diagnosis visit",
    body: "Photos, scans as needed, and a prioritized care plan.",
  },
];

export const galleryImages = [
  { src: "https://picsum.photos/seed/lumen-op-1/900/600", alt: "Treatment suite" },
  { src: "https://picsum.photos/seed/lumen-op-2/900/600", alt: "Consultation lounge" },
  { src: "https://picsum.photos/seed/lumen-op-3/900/600", alt: "Sterilization bay" },
];
