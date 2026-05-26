/* ─── Types ─────────────────────────────────────────────────────── */
export interface Service {
  icon: string
  name: string
  desc: string
  price: string
}

export interface TeamMember {
  name: string
  role: string
  expertise: string
  initial: string
  gradient: string
  isOwner: boolean
}

export interface GalleryItem {
  label: string
  sublabel: string
  gradient: string
  char: string
  tall?: boolean
}

export interface Testimonial {
  name: string
  role: string
  review: string
  rating: number
  initial: string
  color: string
}

/* ─── Services ──────────────────────────────────────────────────── */
export const SERVICES: Service[] = [
  {
    icon: "✂",
    name: "Hair Styling",
    desc: "Precision cuts, blowouts & signature styles tailored to your unique aesthetic.",
    price: "Starting ₹999",
  },
  {
    icon: "◈",
    name: "Hair Coloring",
    desc: "Balayage, highlights & full-color transformations by master colorists.",
    price: "Starting ₹2,499",
  },
  {
    icon: "✦",
    name: "Hair Spa",
    desc: "Deep conditioning, scalp therapies & restorative treatments for lustrous hair.",
    price: "Starting ₹1,499",
  },
  {
    icon: "◇",
    name: "Keratin Treatment",
    desc: "Smoothing treatments that eliminate frizz & restore silky, healthy texture.",
    price: "Starting ₹3,999",
  },
  {
    icon: "❀",
    name: "Facial & Skin Care",
    desc: "Luxury facials, skin analysis & personalized skincare rituals.",
    price: "Starting ₹1,799",
  },
  {
    icon: "♔",
    name: "Beard Grooming",
    desc: "Precision shaping, hot towel shaves & premium conditioning treatments.",
    price: "Starting ₹799",
  },
  {
    icon: "◉",
    name: "Makeup",
    desc: "Editorial, bridal & special occasion styling by expert makeup artists.",
    price: "Starting ₹2,999",
  },
  {
    icon: "✿",
    name: "Nail Services",
    desc: "Manicures, pedicures, nail art & premium gel treatments.",
    price: "Starting ₹1,299",
  },
]

/* ─── Team ──────────────────────────────────────────────────────── */
export const TEAM: TeamMember[] = [
  {
    name: "Abbas Khan",
    role: "Founder & Creative Director",
    expertise: "Color Specialist · Balayage Expert",
    initial: "A",
    gradient: "bg-gradient-to-br from-[#C9A870] to-[#A8875A]",
    isOwner: true,
  },
  {
    name: "Zara Malik",
    role: "Co-Founder & Head Stylist",
    expertise: "Precision Cuts · Keratin Expert",
    initial: "Z",
    gradient: "bg-gradient-to-br from-[#EDD5D5] to-[#C5A8A8]",
    isOwner: true,
  },
  {
    name: "Rayan Ahmed",
    role: "Senior Hair Artist",
    expertise: "Creative Coloring · Highlights",
    initial: "R",
    gradient: "bg-gradient-to-br from-[#D4B8A8] to-[#B89080]",
    isOwner: false,
  },
  {
    name: "Noor Fatima",
    role: "Skin & Beauty Expert",
    expertise: "Facials · Makeup Artistry",
    initial: "N",
    gradient: "bg-gradient-to-br from-[#F0D8C8] to-[#D4A898]",
    isOwner: false,
  },
  {
    name: "Ali Hassan",
    role: "Beard & Grooming Specialist",
    expertise: "Classic Shaves · Beard Design",
    initial: "A",
    gradient: "bg-gradient-to-br from-[#C8C0B0] to-[#A09080]",
    isOwner: false,
  },
  {
    name: "Sana Butt",
    role: "Nail Art Technician",
    expertise: "Gel Nails · 3D Nail Art",
    initial: "S",
    gradient: "bg-gradient-to-br from-[#E8C8D0] to-[#C8A0A8]",
    isOwner: false,
  },
  {
    name: "Omar Sheikh",
    role: "Hair Spa Therapist",
    expertise: "Scalp Treatments · Hair Spa",
    initial: "O",
    gradient: "bg-gradient-to-br from-[#B8C8B8] to-[#90A890]",
    isOwner: false,
  },
  {
    name: "Layla Rizvi",
    role: "Junior Stylist",
    expertise: "Blowouts · Basic Coloring",
    initial: "L",
    gradient: "bg-gradient-to-br from-[#D8C8E0] to-[#B0A0C0]",
    isOwner: false,
  },
]

/* ─── Gallery ───────────────────────────────────────────────────── */
export const GALLERY: GalleryItem[] = [
  {
    label: "Balayage Magic",
    sublabel: "Hair Color",
    gradient: "bg-gradient-to-br from-[#F0D8C8] via-[#E8C8B0] to-[#D4A880]",
    char: "B",
    tall: true,
  },
  {
    label: "Precision Cuts",
    sublabel: "Hair Styling",
    gradient: "bg-gradient-to-br from-[#EDD5D5] via-[#E0C5C5] to-[#C8A8A8]",
    char: "P",
  },
  {
    label: "Keratin Glow",
    sublabel: "Keratin Treatment",
    gradient: "bg-gradient-to-br from-[#E8E0D0] via-[#D8C8B0] to-[#C4A878]",
    char: "K",
  },
  {
    label: "Bridal Looks",
    sublabel: "Makeup",
    gradient: "bg-gradient-to-br from-[#F5E8E8] via-[#EDD8D8] to-[#D8C0C0]",
    char: "✦",
  },
  {
    label: "Nail Artistry",
    sublabel: "Nail Services",
    gradient: "bg-gradient-to-br from-[#D8C8E0] via-[#C8B8D0] to-[#B0A0B8]",
    char: "N",
    tall: true,
  },
  {
    label: "Beard Craft",
    sublabel: "Beard Grooming",
    gradient: "bg-gradient-to-br from-[#C8D0C0] via-[#B8C0B0] to-[#9AA090]",
    char: "♔",
  },
  {
    label: "Skin Ritual",
    sublabel: "Facial & Skin Care",
    gradient: "bg-gradient-to-br from-[#F0E8D8] via-[#E8D8C0] to-[#D0C0A0]",
    char: "❀",
  },
  {
    label: "Hair Spa Day",
    sublabel: "Hair Spa",
    gradient: "bg-gradient-to-br from-[#C8D8D8] via-[#B0C8C8] to-[#90A8A8]",
    char: "✦",
  },
]

/* ─── Testimonials ──────────────────────────────────────────────── */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Aisha Siddiqui",
    role: "Marketing Executive",
    review:
      "The Royal Abbas completely transformed my hair. The atmosphere is divine — I felt like royalty from the moment I walked in. Worth every rupee.",
    rating: 5,
    initial: "A",
    color: "bg-gradient-to-br from-[#C9A870] to-[#A8875A]",
  },
  {
    name: "Bilal Chaudhry",
    role: "Entrepreneur",
    review:
      "Best beard grooming experience I've ever had. The team is incredibly skilled and professional. This is my permanent go-to place, no question.",
    rating: 5,
    initial: "B",
    color: "bg-gradient-to-br from-[#3D2214] to-[#6B3D28]",
  },
  {
    name: "Maryam Tariq",
    role: "Fashion Blogger",
    review:
      "I came for a balayage and left looking like I stepped off a magazine shoot. Abbas is a genius colorist. Absolutely obsessed with my results!",
    rating: 5,
    initial: "M",
    color: "bg-gradient-to-br from-[#EDD5D5] to-[#C5A8A8]",
  },
  {
    name: "Usman Ali",
    role: "Doctor",
    review:
      "Finally a salon that truly understands luxury. Immaculately clean, modern, and the service is impeccable. I've recommended it to all my colleagues.",
    rating: 5,
    initial: "U",
    color: "bg-gradient-to-br from-[#B8C8B8] to-[#90A890]",
  },
  {
    name: "Farah Naz",
    role: "Architect",
    review:
      "The keratin treatment here is life-changing. My hair has never felt this smooth or looked this healthy. The entire experience was pure luxury.",
    rating: 5,
    initial: "F",
    color: "bg-gradient-to-br from-[#D8C8E0] to-[#B0A0B8]",
  },
]
