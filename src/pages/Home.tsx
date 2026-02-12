import { useEffect, useRef } from 'react';
import { ArrowRight, BookOpen, Video, User, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Home() {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const revealRefs = useRef<(HTMLElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        revealRefs.current.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => observer.disconnect();
    }, []);

    const addToRefs = (el: HTMLElement | null) => {
        if (el && !revealRefs.current.includes(el)) {
            revealRefs.current.push(el);
        }
    };

    const onNavigate = (page: string) => {
        navigate(page);
    };

    const innCards = [
        { key: 'traveler', icon: User },
        { key: 'sanctuary', icon: BookOpen },
        { key: 'path', icon: Video },
    ];

    const articles = [
        { key: 'qi', image: '/article-qi.jpg' },
        { key: 'wuwei', image: '/article-wuwei.jpg' },
        { key: 'iching', image: '/article-iching.jpg' },
    ];

    const videoItems = ['1', '2', '3', '4'];

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/hero-mountains.jpg"
                        alt="Misty Mountains"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--background))]/30 via-transparent to-[hsl(var(--background))]" />
                </div>

                {/* Content */}
                <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
                    <div className="animate-ink-flow">
                        <p className="text-sm md:text-base uppercase tracking-[0.3em] text-[hsl(var(--gold))] mb-6">
                            {t('home.hero.subtitle')}
                        </p>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[hsl(var(--ink-grey))] leading-tight mb-6 animate-breathe">
                            {t('home.hero.title')}
                            <span className="block mt-2">{t('home.hero.title_suffix')}</span>
                        </h1>
                        <p className="text-lg md:text-xl text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto mb-10">
                            {t('home.hero.desc')}
                        </p>
                        <button
                            onClick={() => onNavigate('/blog')}
                            className="group inline-flex items-center gap-3 px-8 py-4 bg-[hsl(var(--ink-grey))] text-[hsl(var(--pale-cyan))] rounded-full font-medium transition-all duration-300 hover:bg-[hsl(var(--gold))] hover:shadow-lg hover:shadow-[hsl(var(--gold))]/20"
                        >
                            {t('home.hero.cta')}
                            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
                    <div className="w-6 h-10 border-2 border-[hsl(var(--ink-grey))]/30 rounded-full flex justify-center pt-2">
                        <div className="w-1.5 h-3 bg-[hsl(var(--gold))] rounded-full animate-bounce" />
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        {/* Text Content */}
                        <div ref={addToRefs as any} className="reveal">
                            <p className="text-sm uppercase tracking-[0.2em] text-[hsl(var(--gold))] mb-4">
                                {t('home.mission.subtitle')}
                            </p>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[hsl(var(--ink-grey))] mb-8">
                                {t('home.mission.title')}
                            </h2>
                            <blockquote className="border-l-4 border-[hsl(var(--gold))] pl-6 mb-8">
                                <p className="text-xl md:text-2xl text-[hsl(var(--foreground))] italic leading-relaxed">
                                    "{t('home.mission.quote')}"
                                </p>
                            </blockquote>
                            <p className="text-base md:text-lg text-[hsl(var(--muted-foreground))] leading-relaxed mb-6">
                                {t('home.mission.desc')}
                            </p>
                            <button
                                onClick={() => onNavigate('/about')}
                                className="inline-flex items-center gap-2 text-[hsl(var(--gold))] font-medium hover:underline"
                            >
                                {t('home.mission.cta')} <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Images */}
                        <div ref={addToRefs as any} className="reveal relative">
                            <div className="relative grid grid-cols-2 gap-4">
                                <div className="space-y-4 mt-8">
                                    <div className="card-3d rounded-2xl overflow-hidden shadow-xl">
                                        <img
                                            src="/mission-city.png"
                                            alt="City and Tai Chi"
                                            className="w-full h-48 object-cover"
                                        />
                                    </div>
                                    <div className="card-3d rounded-2xl overflow-hidden shadow-xl">
                                        <img
                                            src="/mission-taichi.png"
                                            alt="Tai Chi Symbol"
                                            className="w-full h-48 object-cover bg-[hsl(var(--secondary))]"
                                        />
                                    </div>
                                </div>
                                <div className="card-3d rounded-2xl overflow-hidden shadow-xl">
                                    <img
                                        src="/mission-mountain.jpg"
                                        alt="Mountain Landscape"
                                        className="w-full h-full object-cover min-h-[400px]"
                                    />
                                </div>
                            </div>
                            {/* Decorative Element */}
                            <div className="absolute -z-10 -bottom-8 -right-8 w-64 h-64 bg-[hsl(var(--gold))]/10 rounded-full blur-3xl" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Xiaoyao Inn Section */}
            <section className="py-20 md:py-32 relative overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/inn-background.jpg"
                        alt="Xiaoyao Inn"
                        className="w-full h-full object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--background))] via-[hsl(var(--background))]/80 to-[hsl(var(--background))]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div ref={addToRefs as any} className="reveal text-center mb-16">
                        <p className="text-sm uppercase tracking-[0.2em] text-[hsl(var(--gold))] mb-4">
                            {t('home.inn.subtitle')}
                        </p>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[hsl(var(--ink-grey))] mb-6">
                            {t('home.inn.title')}
                        </h2>
                        <p className="text-lg text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
                            {t('home.inn.desc')}
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                        {innCards.map((card, index) => (
                            <div
                                key={card.key}
                                ref={addToRefs as any}
                                className="reveal group"
                                style={{ transitionDelay: `${index * 100}ms` }}
                            >
                                <div className="h-full p-8 bg-[hsl(var(--card))]/80 backdrop-blur-sm rounded-2xl border border-[hsl(var(--border))] transition-all duration-500 hover:shadow-xl hover:shadow-[hsl(var(--gold))]/10 hover:-translate-y-2">
                                    <div className="w-14 h-14 rounded-xl bg-[hsl(var(--gold))]/10 flex items-center justify-center mb-6 group-hover:bg-[hsl(var(--gold))]/20 transition-colors">
                                        <card.icon className="w-7 h-7 text-[hsl(var(--gold))]" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-[hsl(var(--ink-grey))] mb-4">
                                        {t(`home.inn.cards.${card.key}.title`)}
                                    </h3>
                                    <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
                                        {t(`home.inn.cards.${card.key}.desc`)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div ref={addToRefs as any} className="reveal text-center mt-12">
                        <button
                            onClick={() => onNavigate('/contact')}
                            className="inline-flex items-center gap-3 px-8 py-4 border-2 border-[hsl(var(--ink-grey))] text-[hsl(var(--ink-grey))] rounded-full font-medium transition-all duration-300 hover:bg-[hsl(var(--ink-grey))] hover:text-[hsl(var(--pale-cyan))]"
                        >
                            <Mail className="w-5 h-5" />
                            {t('home.inn.cta')}
                        </button>
                    </div>
                </div>
            </section>

            {/* Featured Articles Preview */}
            <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div ref={addToRefs as any} className="reveal flex flex-col md:flex-row md:items-end md:justify-between mb-12">
                        <div>
                            <p className="text-sm uppercase tracking-[0.2em] text-[hsl(var(--gold))] mb-4">
                                {t('home.articles.subtitle')}
                            </p>
                            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--ink-grey))]">
                                {t('home.articles.title')}
                            </h2>
                        </div>
                        <button
                            onClick={() => onNavigate('/blog')}
                            className="mt-4 md:mt-0 inline-flex items-center gap-2 text-[hsl(var(--gold))] font-medium hover:underline"
                        >
                            {t('home.articles.cta')} <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                        {articles.map((article, index) => (
                            <div
                                key={article.key}
                                ref={addToRefs as any}
                                className="reveal group cursor-pointer"
                                style={{ transitionDelay: `${index * 100}ms` }}
                                onClick={() => onNavigate('/blog')}
                            >
                                <div className="relative overflow-hidden rounded-2xl mb-4">
                                    <img
                                        src={article.image}
                                        alt={t(`home.articles.items.${article.key}.title`)}
                                        className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 px-3 py-1 bg-[hsl(var(--background))]/90 backdrop-blur-sm rounded-full text-xs font-medium text-[hsl(var(--gold))]">
                                        {t(`home.articles.items.${article.key}.category`)}
                                    </div>
                                </div>
                                <h3 className="text-xl font-semibold text-[hsl(var(--ink-grey))] mb-2 group-hover:text-[hsl(var(--gold))] transition-colors">
                                    {t(`home.articles.items.${article.key}.title`)}
                                </h3>
                                <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed">
                                    {t(`home.articles.items.${article.key}.excerpt`)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video Preview Section */}
            <section className="py-20 md:py-32 bg-[hsl(var(--ink-grey))] text-[hsl(var(--pale-cyan))]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div ref={addToRefs as any} className="reveal">
                            <p className="text-sm uppercase tracking-[0.2em] text-[hsl(var(--gold))] mb-4">
                                {t('home.video.subtitle')}
                            </p>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                                {t('home.video.title')}
                            </h2>
                            <p className="text-lg text-[hsl(var(--pale-cyan))]/70 leading-relaxed mb-8">
                                {t('home.video.desc')}
                            </p>
                            <div className="space-y-4 mb-8">
                                {videoItems.map((itemKey) => (
                                    <div key={itemKey} className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-[hsl(var(--gold))]" />
                                        <span className="text-[hsl(var(--pale-cyan))]/80">{t(`home.video.items.${itemKey}`)}</span>
                                    </div>
                                ))}
                            </div>
                            <button
                                onClick={() => onNavigate('/blog')}
                                className="inline-flex items-center gap-3 px-8 py-4 bg-[hsl(var(--gold))] text-[hsl(var(--ink-grey))] rounded-full font-medium transition-all duration-300 hover:bg-[hsl(var(--pale-cyan))]"
                            >
                                <Video className="w-5 h-5" />
                                {t('home.video.cta')}
                            </button>
                        </div>

                        <div ref={addToRefs as any} className="reveal relative">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src="/video-meditation.jpg"
                                    alt="Meditation Video"
                                    className="w-full h-auto"
                                />
                                <div className="absolute inset-0 bg-[hsl(var(--ink-grey))]/30 flex items-center justify-center">
                                    <div className="w-20 h-20 rounded-full bg-[hsl(var(--gold))] flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110">
                                        <Video className="w-8 h-8 text-[hsl(var(--ink-grey))] ml-1" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
