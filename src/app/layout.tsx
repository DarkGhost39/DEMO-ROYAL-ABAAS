import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Jost } from "next/font/google"
import "./globals.css"

/* ─── Fonts ─────────────────────────────────────────────────────── */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
})

const jost = Jost({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
})

/* ─── Metadata ──────────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: "The Royal Abbas — Luxury Unisex Salon",
  description:
    "Premium luxury unisex salon offering expert hair styling, coloring, keratin treatments, facials, beard grooming, makeup, and nail services. Book via WhatsApp.",
  keywords: [
    "luxury salon",
    "unisex salon",
    "hair salon",
    "The Royal Abbas",
    "beauty salon",
    "premium grooming",
    "hair coloring",
    "keratin treatment",
  ],
  openGraph: {
    title: "The Royal Abbas — Luxury Unisex Salon",
    description: "Where Elegance Meets Artistry. Premium beauty & grooming experience.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FEFCF9",
}

/* ─── Root Layout ───────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable}`}
    >
      <body className="font-jost bg-ivory text-charcoal antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
