import { useState } from 'react';
import { ShoppingBag, Star, Eye } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Newsletter from '../sections/Newsletter';
import { useCartStore } from '../store/cartStore';

interface MeditationProduct {
    id: string;
    nameKey: string;
    descKey: string;
    price: number;
    originalPrice: number;
    image: string;
    rating: number;
    reviews: number;
    category: string;
}

const products: MeditationProduct[] = [
    {
        id: 'med-1',
        nameKey: 'meditation.products.1.name',
        descKey: 'meditation.products.1.desc',
        price: 268,
        originalPrice: 358,
        image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&q=80',
        rating: 4.9,
        reviews: 128,
        category: 'cushion',
    },
    {
        id: 'med-2',
        nameKey: 'meditation.products.2.name',
        descKey: 'meditation.products.2.desc',
        price: 188,
        originalPrice: 258,
        image: 'https://images.unsplash.com/photo-1602192509154-0b900ee1f851?w=600&q=80',
        rating: 4.8,
        reviews: 96,
        category: 'incense',
    },
    {
        id: 'med-3',
        nameKey: 'meditation.products.3.name',
        descKey: 'meditation.products.3.desc',
        price: 128,
        originalPrice: 168,
        image: 'https://images.unsplash.com/photo-1611095564985-f2e63e3a5ef1?w=600&q=80',
        rating: 4.7,
        reviews: 214,
        category: 'mala',
    },
    {
        id: 'med-4',
        nameKey: 'meditation.products.4.name',
        descKey: 'meditation.products.4.desc',
        price: 368,
        originalPrice: 468,
        image: 'https://images.unsplash.com/photo-1609252925148-b0f1b515e111?w=600&q=80',
        rating: 4.9,
        reviews: 73,
        category: 'bowl',
    },
    {
        id: 'med-5',
        nameKey: 'meditation.products.5.name',
        descKey: 'meditation.products.5.desc',
        price: 88,
        originalPrice: 128,
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
        rating: 4.6,
        reviews: 182,
        category: 'candle',
    },
    {
        id: 'med-6',
        nameKey: 'meditation.products.6.name',
        descKey: 'meditation.products.6.desc',
        price: 458,
        originalPrice: 598,
        image: 'https://images.unsplash.com/photo-1600618528240-fb9fc964b853?w=600&q=80',
        rating: 4.8,
        reviews: 56,
        category: 'set',
    },
];

const categories = ['all', 'cushion', 'incense', 'mala', 'bowl', 'candle', 'set'];

export default function MeditationPage() {
    const { t } = useTranslation();
    const [activeCategory, setActiveCategory] = useState('all');
    const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
    const { addItem } = useCartStore();

    const filteredProducts =
        activeCategory === 'all'
            ? products
            : products.filter((p) => p.category === activeCategory);

    const handleAddToCart = (product: MeditationProduct) => {
        addItem({
            id: product.id,
            name: t(product.nameKey),
            price: product.price,
            image: product.image,
        });
    };

    return (
        <div>
            {/* Hero Banner */}
            <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            'url(https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1600&q=80)',
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
                <div className="absolute inset-0 flex items-center justify-center text-center">
                    <div className="max-w-3xl px-4">
                        <p className="text-[#c9a86c] text-sm uppercase tracking-[0.4em] mb-4 animate-fade-in">
                            {t('meditation.badge')}
                        </p>
                        <h1
                            className="text-4xl md:text-6xl lg:text-7xl text-white mb-6"
                            style={{ fontFamily: 'Cormorant Garamond, Noto Serif SC, serif' }}
                        >
                            {t('meditation.title')}
                        </h1>
                        <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                            {t('meditation.subtitle')}
                        </p>
                    </div>
                </div>
            </div>

            {/* Intro Section */}
            <section className="py-16 md:py-24 bg-[#faf9f7]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8 md:gap-12">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="text-center group">
                                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#c9a86c]/10 flex items-center justify-center group-hover:bg-[#c9a86c]/20 transition-colors duration-300">
                                    <span className="text-2xl">{['🧘', '🕯️', '📿'][i - 1]}</span>
                                </div>
                                <h3
                                    className="text-xl mb-3 text-[#1a1a1a]"
                                    style={{ fontFamily: 'Cormorant Garamond, Noto Serif SC, serif' }}
                                >
                                    {t(`meditation.features.${i}.title`)}
                                </h3>
                                <p className="text-[#6b6b6b] text-sm leading-relaxed">
                                    {t(`meditation.features.${i}.desc`)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section className="py-16 md:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2
                            className="text-3xl md:text-4xl text-[#1a1a1a] mb-4"
                            style={{ fontFamily: 'Cormorant Garamond, Noto Serif SC, serif' }}
                        >
                            {t('meditation.shop_title')}
                        </h2>
                        <p className="text-[#6b6b6b] max-w-2xl mx-auto">
                            {t('meditation.shop_subtitle')}
                        </p>
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 text-sm tracking-wide transition-all duration-300 border ${activeCategory === cat
                                    ? 'bg-[#1a1a1a] text-white border-[#1a1a1a]'
                                    : 'bg-transparent text-[#6b6b6b] border-[#e5e2dc] hover:border-[#c9a86c] hover:text-[#c9a86c]'
                                    }`}
                            >
                                {t(`meditation.categories.${cat}`)}
                            </button>
                        ))}
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProducts.map((product) => (
                            <div
                                key={product.id}
                                className="group relative"
                                onMouseEnter={() => setHoveredProduct(product.id)}
                                onMouseLeave={() => setHoveredProduct(null)}
                            >
                                {/* Image */}
                                <div className="relative aspect-square overflow-hidden mb-4 bg-[#f5f3ef]">
                                    <img
                                        src={product.image}
                                        alt={t(product.nameKey)}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />

                                    {/* Sale Badge */}
                                    {product.originalPrice > product.price && (
                                        <div className="absolute top-3 left-3 bg-[#c45c4a] text-white text-xs px-3 py-1 tracking-wide">
                                            {t('products.save')} ¥{product.originalPrice - product.price}
                                        </div>
                                    )}

                                    {/* Hover Overlay */}
                                    <div
                                        className={`absolute inset-0 bg-black/20 flex items-center justify-center gap-3 transition-opacity duration-300 ${hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                                            }`}
                                    >
                                        <button
                                            onClick={() => handleAddToCart(product)}
                                            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#1a1a1a] hover:bg-[#c9a86c] hover:text-white transition-colors shadow-lg transform hover:scale-110 duration-200"
                                            title={t('products.add_to_cart')}
                                        >
                                            <ShoppingBag className="w-5 h-5" />
                                        </button>
                                        <button
                                            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#1a1a1a] hover:bg-[#c9a86c] hover:text-white transition-colors shadow-lg transform hover:scale-110 duration-200"
                                            title={t('meditation.quick_view')}
                                        >
                                            <Eye className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>

                                {/* Product Info */}
                                <div>
                                    <h3 className="text-[#1a1a1a] font-medium mb-1 group-hover:text-[#c9a86c] transition-colors">
                                        {t(product.nameKey)}
                                    </h3>
                                    <p className="text-[#6b6b6b] text-xs mb-2 line-clamp-2">
                                        {t(product.descKey)}
                                    </p>
                                    <div className="flex items-center gap-1 mb-2">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Star
                                                key={i}
                                                className={`w-3 h-3 ${i < Math.floor(product.rating)
                                                    ? 'fill-[#c9a86c] text-[#c9a86c]'
                                                    : 'text-[#e5e2dc]'
                                                    }`}
                                            />
                                        ))}
                                        <span className="text-xs text-[#6b6b6b] ml-1">
                                            ({product.reviews})
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[#c9a86c] font-medium">¥{product.price}</span>
                                        {product.originalPrice > product.price && (
                                            <span className="text-[#6b6b6b] text-sm line-through">
                                                ¥{product.originalPrice}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Meditation Guide Banner */}
            <section className="relative py-24 md:py-32 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-fixed"
                    style={{
                        backgroundImage:
                            'url(https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?w=1600&q=80)',
                    }}
                />
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
                    <h2
                        className="text-3xl md:text-5xl mb-6"
                        style={{ fontFamily: 'Cormorant Garamond, Noto Serif SC, serif' }}
                    >
                        {t('meditation.guide_title')}
                    </h2>
                    <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                        {t('meditation.guide_desc')}
                    </p>
                    <a
                        href="#"
                        className="inline-block px-10 py-4 border-2 border-[#c9a86c] text-[#c9a86c] text-sm uppercase tracking-[0.2em] hover:bg-[#c9a86c] hover:text-white transition-all duration-300"
                    >
                        {t('meditation.guide_cta')}
                    </a>
                </div>
            </section>

            <Newsletter />
        </div>
    );
}
