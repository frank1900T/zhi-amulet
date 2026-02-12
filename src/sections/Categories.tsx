import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const categories = [
  {
    id: 1,
    nameKey: 'categories.items.beads',
    image: '/images/category-1.jpg',
    href: '#products',
  },
  {
    id: 2,
    nameKey: 'categories.items.necklaces',
    image: '/images/category-2.jpg',
    href: '#products',
  },
  {
    id: 3,
    nameKey: 'categories.items.bracelets',
    image: '/images/category-3.jpg',
    href: '#products',
  },
  {
    id: 4,
    nameKey: 'categories.items.rings',
    image: '/images/category-4.jpg',
    href: '#products',
  },
  {
    id: 5,
    nameKey: 'categories.items.earrings',
    image: '/images/category-5.jpg',
    href: '#products',
  },
  {
    id: 6,
    nameKey: 'categories.items.anklets',
    image: '/images/category-6.jpg',
    href: '#products',
  },
];

export default function Categories() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="categories"
      ref={sectionRef}
      className="py-20 md:py-28 bg-[#f5f3ef]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2
            className={`section-title mb-4 transition-all duration-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
          >
            {t('categories.title')}
          </h2>
          <p
            className={`text-[#6b6b6b] max-w-2xl mx-auto transition-all duration-600 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
          >
            {t('categories.subtitle')}
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <a
              key={category.id}
              href={category.href}
              className={`group relative aspect-square overflow-hidden transition-all duration-600 ${isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-12'
                }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <img
                src={category.image}
                alt={t(category.nameKey)}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <h3
                  className="text-xl md:text-2xl mb-2 transition-transform duration-300 group-hover:-translate-y-2"
                  style={{ fontFamily: 'Cormorant Garamond, Noto Serif SC, serif' }}
                >
                  {t(category.nameKey)}
                </h3>
                <span className="text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 flex items-center gap-1">
                  {t('categories.explore')}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
