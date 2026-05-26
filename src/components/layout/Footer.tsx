import { Instagram, Phone, Clock } from "lucide-react"
import { WA_URL, SITE_NAME, HOURS, DEVELOPER, INSTAGRAM, SITE_PHONE } from "@/lib/constants"

const WaIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default function Footer() {
  return (
    <footer className="bg-mocha text-ivory">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">

          {/* Brand */}
          <div>
            <div className="font-cormorant text-2xl font-semibold tracking-[0.12em] uppercase mb-3">
              THE <span className="text-gold italic">ROYAL</span> ABBAS
            </div>
            <p className="font-jost text-sm font-light text-ivory/50 leading-relaxed max-w-xs mb-6">
              A premium luxury sanctuary for beauty and grooming, crafted for those who demand nothing but the finest.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-ivory/15 flex items-center justify-center text-ivory/50 hover:border-gold hover:text-gold transition-colors duration-300"
              >
                <Instagram size={14} />
              </a>
              <a
                href={WA_URL}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-ivory/15 flex items-center justify-center text-ivory/50 hover:border-gold hover:text-gold transition-colors duration-300"
              >
                <WaIcon />
              </a>
              <a
                href={`tel:${SITE_PHONE}`}
                aria-label="Call us"
                className="w-9 h-9 rounded-full border border-ivory/15 flex items-center justify-center text-ivory/50 hover:border-gold hover:text-gold transition-colors duration-300"
              >
                <Phone size={14} />
              </a>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Clock size={13} className="text-gold" />
              <span className="font-jost text-[10px] tracking-[0.28em] uppercase text-gold">
                Opening Hours
              </span>
            </div>
            <ul className="space-y-3">
              {HOURS.map(({ day, time }) => (
                <li
                  key={day}
                  className="flex items-center justify-between gap-4 pb-3 border-b border-ivory/6 last:border-0"
                >
                  <span className="font-jost text-sm font-light text-ivory/60">{day}</span>
                  <span className="font-jost text-sm font-light text-ivory/35">{time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links + Book */}
          <div>
            <span className="font-jost text-[10px] tracking-[0.28em] uppercase text-gold mb-6 block">
              Quick Links
            </span>
            <ul className="space-y-3 mb-8">
              {["About Us", "Services", "Our Team", "Gallery", "Book Now"].map((item) => (
                <li key={item}>
                  <a
                    href={item === "Book Now" ? WA_URL : `#${item.toLowerCase().replace(/\s+/g, "")}`}
                    target={item === "Book Now" ? "_blank" : undefined}
                    rel={item === "Book Now" ? "noreferrer noopener" : undefined}
                    className="font-jost text-sm font-light text-ivory/50 hover:text-gold transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={WA_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-ivory font-jost text-xs tracking-[0.15em] uppercase rounded-full hover:bg-gold-dark transition-colors duration-300"
            >
              <WaIcon /> Book on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-ivory/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-jost text-[11px] text-ivory/25 tracking-[0.05em]">
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p className="font-jost text-[11px] text-ivory/25 tracking-[0.05em]">
            Developed by{" "}
            <span className="text-gold/70">{DEVELOPER}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
