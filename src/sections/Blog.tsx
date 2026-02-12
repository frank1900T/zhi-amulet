import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const blogPosts = [
  {
    id: 1,
    titleKey: 'blog.posts.1.title',
    excerptKey: 'blog.posts.1.excerpt',
    image: '/images/blog-1.jpg',
    dateKey: 'blog.posts.1.date',
    href: '#',
  },
  {
    id: 2,
    titleKey: 'blog.posts.2.title',
    excerptKey: 'blog.posts.2.excerpt',
    image: '/images/blog-2.jpg',
    dateKey: 'blog.posts.2.date',
    href: '#',
  },
  {
    id: 3,
    titleKey: 'blog.posts.3.title',
    excerptKey: 'blog.posts.3.excerpt',
    image: '/images/blog-3.jpg',
    dateKey: 'blog.posts.3.date',
    href: '#',
  },
];

export default function Blog() {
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
    <section ref={sectionRef} className="py-20 md:py-28 bg-[#f5f3ef]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2
              className={`section-title mb-2 transition-all duration-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
            >
              {t('blog.title')}
            </h2>
            <p
              className={`text-[#6b6b6b] transition-all duration-600 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
            >
              {t('blog.subtitle')}
            </p>
          </div>
          <a
            href="#"
            className={`hidden sm:flex items-center gap-2 text-sm text-[#1a1a1a] hover:text-[#c9a86c] transition-all duration-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
              }`}
          >
            {t('blog.view_all')}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={post.id}
              className={`group bg-white transition-all duration-600 ${isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-12'
                }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Image */}
              <a href={post.href} className="block relative aspect-video overflow-hidden">
                <img
                  src={post.image}
                  alt={t(post.titleKey)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </a>

              {/* Content */}
              <div className="p-6">
                {/* Date */}
                <div className="flex items-center gap-2 text-xs text-[#6b6b6b] mb-3">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{t(post.dateKey)}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-medium mb-3 group-hover:text-[#c9a86c] transition-colors line-clamp-2">
                  <a href={post.href}>{t(post.titleKey)}</a>
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-[#6b6b6b] line-clamp-2 mb-4">
                  {t(post.excerptKey)}
                </p>

                {/* Read More */}
                <a
                  href={post.href}
                  className="inline-flex items-center gap-1 text-sm text-[#1a1a1a] hover:text-[#c9a86c] transition-colors group/link"
                >
                  {t('blog.read_more')}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 text-center sm:hidden">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-[#1a1a1a] hover:text-[#c9a86c] transition-colors"
          >
            {t('blog.view_all')}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
