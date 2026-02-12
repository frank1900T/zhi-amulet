import Blog from '../sections/Blog';
import Newsletter from '../sections/Newsletter';
import { useTranslation } from 'react-i18next';

export default function BlogPage() {
    const { t } = useTranslation();

    return (
        <div>
            <div className="bg-[#f5f3ef] py-12 md:py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-light mb-4" style={{ fontFamily: 'Cormorant Garamond, Noto Serif SC, serif' }}>
                    {t('nav.blog')}
                </h1>
                <p className="text-[#6b6b6b] max-w-2xl mx-auto px-4">
                    {t('blog.subtitle')}
                </p>
            </div>
            <Blog />
            <Newsletter />
        </div>
    );
}
