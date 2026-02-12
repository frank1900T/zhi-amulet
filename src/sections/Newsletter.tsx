import { useState, useEffect, useRef } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { useTranslation, Trans } from 'react-i18next';

export default function Newsletter() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-[#2c2c2c]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div
          className={`inline-flex items-center justify-center w-16 h-16 bg-[#c9a86c]/20 rounded-full mb-6 transition-all duration-600 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}
        >
          <Sparkles className="w-8 h-8 text-[#c9a86c]" />
        </div>

        {/* Title */}
        <h2
          className={`text-3xl md:text-4xl text-white mb-4 transition-all duration-600 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          style={{ fontFamily: 'Cormorant Garamond, Noto Serif SC, serif' }}
        >
          {t('newsletter.title')}
        </h2>

        {/* Subtitle */}
        <p
          className={`text-white/70 mb-8 transition-all duration-600 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <Trans i18nKey="newsletter.subtitle">
            订阅即可获得 <span className="text-[#c9a86c] font-medium">15%</span> 首单优惠
          </Trans>
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className={`flex flex-col sm:flex-row gap-4 max-w-md mx-auto transition-all duration-600 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <div className="flex-1 relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('newsletter.placeholder')}
              className="w-full px-4 py-4 bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-[#c9a86c] transition-colors"
              required
            />
          </div>
          <button
            type="submit"
            className="px-8 py-4 bg-[#c9a86c] text-white font-medium tracking-wide hover:bg-[#a88b55] transition-colors flex items-center justify-center gap-2"
          >
            {isSubmitted ? (
              t('newsletter.success')
            ) : (
              <>
                {t('newsletter.submit')}
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Privacy Note */}
        <p
          className={`text-white/40 text-xs mt-6 transition-all duration-600 delay-400 ${isVisible ? 'opacity-100' : 'opacity-0'
            }`}
        >
          {t('newsletter.privacy')}
        </p>
      </div>
    </section>
  );
}
