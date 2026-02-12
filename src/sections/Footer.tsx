import { Instagram, Facebook, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const exploreLinks = [
  { key: 'footer.links.about', href: '#about' },
  { key: 'footer.links.blog', href: '#' },
  { key: 'footer.links.gemstone', href: '#' },
  { key: 'footer.links.symbolism', href: '#' },
  { key: 'footer.links.size_guide', href: '#' },
];

const supportLinks = [
  { key: 'footer.links.contact', href: '#' },
  { key: 'footer.links.tracking', href: '#' },
  { key: 'footer.links.refund', href: '#' },
  { key: 'footer.links.shipping', href: '#' },
  { key: 'footer.links.faq', href: '#' },
];

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'YouTube', icon: Youtube, href: '#' },
];

export default function Footer() {
  const { t } = useTranslation();

  const popularSearches = t('footer.popular_terms', { returnObjects: true }) as string[];

  return (
    <footer className="bg-[#1a1a1a] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="/" className="inline-block mb-6">
              <span
                className="text-2xl font-light tracking-wide text-white"
                style={{ fontFamily: 'Cormorant Garamond, Noto Serif SC, serif' }}
              >
                {t('禅意饰界')}
              </span>
            </a>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              {t('footer.description')}
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-white/60">
                <MapPin className="w-4 h-4 text-[#c9a86c]" />
                <span>{t('footer.address')}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/60">
                <Phone className="w-4 h-4 text-[#c9a86c]" />
                <span>400-888-8888</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/60">
                <Mail className="w-4 h-4 text-[#c9a86c]" />
                <span>Frank1900T@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-medium tracking-widest uppercase mb-6">
              {t('footer.sections.explore')}
            </h3>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-[#c9a86c] transition-colors"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-medium tracking-widest uppercase mb-6">
              {t('footer.sections.support')}
            </h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-[#c9a86c] transition-colors"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Searches & Social */}
          <div>
            <h3 className="text-sm font-medium tracking-widest uppercase mb-6">
              {t('footer.sections.popular')}
            </h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {popularSearches.map((term) => (
                <a
                  key={term}
                  href="#"
                  className="px-3 py-1.5 bg-white/10 text-xs text-white/70 hover:bg-[#c9a86c] hover:text-white transition-colors"
                >
                  {term}
                </a>
              ))}
            </div>

            <h3 className="text-sm font-medium tracking-widest uppercase mb-4">
              {t('footer.sections.follow')}
            </h3>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 flex items-center justify-center text-white/70 hover:bg-[#c9a86c] hover:text-white transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/40">
              {t('footer.copyright')}
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                {t('footer.privacy_policy')}
              </a>
              <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                {t('footer.terms')}
              </a>
              <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                {t('footer.cookie_settings')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
