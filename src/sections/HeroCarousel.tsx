import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const SLIDE_COUNT = 3;

export default function HeroCarousel() {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const slides = Array.from({ length: SLIDE_COUNT }, (_, i) => ({
    id: i + 1,
    image: `/images/hero-${i + 1}.jpg`,
    title: t(`hero.slide${i + 1}.title`),
    subtitle: t(`hero.slide${i + 1}.subtitle`),
    description: t(`hero.slide${i + 1}.description`),
    cta: t(`hero.slide${i + 1}.cta`),
    ctaLink: i === 2 ? '#about' : '#products',
  }));

  const goToSlide = useCallback((index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 800);
  }, [isAnimating]);

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % SLIDE_COUNT);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + SLIDE_COUNT) % SLIDE_COUNT);
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-800 ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms]"
            style={{
              backgroundImage: `url(${slide.image})`,
              transform: index === currentSlide ? 'scale(1.05)' : 'scale(1)',
            }}
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4 max-w-4xl">
              <h2
                className={`text-lg md:text-xl tracking-[0.3em] uppercase mb-4 transition-all duration-600 delay-200 ${index === currentSlide
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                  }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {slide.title}
              </h2>
              <h1
                className={`text-4xl md:text-6xl lg:text-7xl mb-6 transition-all duration-600 delay-400 ${index === currentSlide
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                  }`}
                style={{ fontFamily: 'Cormorant Garamond, Noto Serif SC, serif' }}
              >
                {slide.subtitle}
              </h1>
              <p
                className={`text-base md:text-lg mb-8 max-w-xl mx-auto text-white/90 transition-all duration-600 delay-600 ${index === currentSlide
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                  }`}
              >
                {slide.description}
              </p>
              <a
                href={slide.ctaLink}
                className={`inline-block btn-primary transition-all duration-600 delay-800 ${index === currentSlide
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                  }`}
              >
                {slide.cta}
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      {/* ... navigation code remains same ... */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-[#1a1a1a] transition-all duration-300"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-[#1a1a1a] transition-all duration-300"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-1 transition-all duration-300 ${index === currentSlide
                ? 'w-8 bg-white'
                : 'w-4 bg-white/50 hover:bg-white/70'
              }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 z-20 hidden md:block">
        <div className="flex flex-col items-center gap-2 text-white/70">
          <span className="text-xs tracking-widest uppercase rotate-90 origin-center translate-y-8">
            {t('common.scroll', 'Scroll')}
          </span>
          <div className="w-px h-16 bg-white/30 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-4 bg-white animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
