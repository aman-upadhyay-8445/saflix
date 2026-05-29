import { Globe, Mail, MapPin, Phone, Share2, MessageCircle } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/constants';

const socialLinks = [
  { icon: Share2, label: 'Share', href: '#' },
  { icon: MessageCircle, label: 'WhatsApp', href: BRAND.whatsappUrl },
  { icon: Globe, label: 'Website', href: '#home' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-navy-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-aqua-500 font-display text-xl font-extrabold text-navy-900">
                S
              </div>
              <div>
                <span className="font-display text-lg font-bold text-white">
                  {BRAND.name}
                </span>
                <span className="block text-xs text-slate-500">
                  Cleaning Solutions
                </span>
              </div>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {BRAND.tagline} Premium floor cleaners and dishwasher liquids from
              Delhi, India.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl glass text-slate-400 transition-colors hover:border-cyan-400/30 hover:text-cyan-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white">Products</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>Floor Cleaner – Rose</li>
              <li>Floor Cleaner – Lemon</li>
              <li>Floor Cleaner – Chandan</li>
              <li>Dishwasher Liquid – Lime</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-300"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {BRAND.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="h-4 w-4 shrink-0" />
                {BRAND.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {year} {BRAND.fullName}. All rights reserved.
          </p>
          <p className="text-sm text-slate-600">
            Made with care in Delhi, India
          </p>
        </div>
      </div>
    </footer>
  );
}
