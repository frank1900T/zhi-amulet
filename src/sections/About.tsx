import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 md:py-28 bg-[#faf9f7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-800 ${isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-12'
              }`}
          >
            <div className="relative">
              <img
                src="/images/about.jpg"
                alt={t('about.title')}
                className="w-full aspect-[3/4] object-cover"
              />
              {/* Decorative Border */}
              <div
                className={`absolute -bottom-4 -right-4 w-full h-full border-2 border-[#c9a86c] -z-10 transition-all duration-600 delay-400 ${isVisible
                    ? 'opacity-100 translate-x-0 translate-y-0'
                    : 'opacity-0 translate-x-4 translate-y-4'
                  }`}
              />
            </div>
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-800 delay-200 ${isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-12'
              }`}
          >
            <span className="text-[#c9a86c] text-sm tracking-widest uppercase mb-4 block">
              {t('about.subtitle')}
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl mb-6"
              style={{ fontFamily: 'Cormorant Garamond, Noto Serif SC, serif' }}
            >
              {t('about.title')}
            </h2>
            <div className="space-y-4 text-[#6b6b6b] leading-relaxed">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
              <p>{t('about.p4')}</p>
            </div>

            {/* Signature */}
            <div className="mt-8 pt-8 border-t border-[#e5e2dc]">
              <p
                className="text-2xl text-[#c9a86c] italic"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {t('about.founder')}
              </p>
              <p className="text-sm text-[#6b6b6b] mt-1">{t('about.role')}</p>
            </div>

            {/* CTA */}
            <a
              href="#"
              className="inline-flex items-center gap-2 mt-8 text-[#1a1a1a] hover:text-[#c9a86c] transition-colors group"
            >
              <span className="text-sm font-medium tracking-wide">{t('about.more')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
