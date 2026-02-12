import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ShoppingBag, Heart } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useTranslation } from 'react-i18next';

interface Product {
  id: string;
  nameKey: string;
  price: number;
  originalPrice: number;
  image: string;
  rating: number;
}

const products: Product[] = [
  {
    id: '1',
    nameKey: 'products.items.1',
    price: 299,
    originalPrice: 399,
    image: '/images/product-1.jpg',
    rating: 158,
  },
  {
    id: '2',
    nameKey: 'products.items.2',
    price: 359,
    originalPrice: 459,
    image: '/images/product-2.jpg',
    rating: 89,
  },
  {
    id: '3',
    nameKey: 'products.items.3',
    price: 459,
    originalPrice: 599,
    image: '/images/product-3.jpg',
    rating: 76,
  },
  {
    id: '4',
    nameKey: 'products.items.4',
    price: 259,
    originalPrice: 329,
    image: '/images/product-4.jpg',
    rating: 45,
  },
  {
    id: '5',
    nameKey: 'products.items.5',
    price: 389,
    originalPrice: 499,
    image: '/images/product-5.jpg',
    rating: 62,
  },
  {
    id: '6',
    nameKey: 'products.items.6',
    price: 329,
    originalPrice: 429,
    image: '/images/product-6.jpg',
    rating: 38,
  },
];

export default function ProductShowcase() {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const addItem = useCartStore((state) => state.addItem);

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

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: t(product.nameKey),
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
    });
  };

  return (
    <section
      id="products"
      ref={sectionRef}
      className="py-20 md:py-28 bg-[#faf9f7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2
              className={`section-title mb-2 transition-all duration-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
            >
              {t('products.title')}
            </h2>
            <p
              className={`text-[#6b6b6b] transition-all duration-600 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
            >
              {t('products.subtitle')}
            </p>
          </div>
          <a
            href="#"
            className={`hidden sm:flex items-center gap-2 text-sm text-[#1a1a1a] hover:text-[#c9a86c] transition-all duration-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
              }`}
          >
            {t('products.view_all')}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`group product-card transition-all duration-600 ${isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-12'
                }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden bg-[#f5f3ef]">
                <img
                  src={product.image}
                  alt={t(product.nameKey)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                />

                {/* Sale Badge */}
                <div className="absolute top-4 left-4 bg-[#c45c4a] text-white text-xs px-3 py-1">
                  {t('products.save')} ¥{product.originalPrice - product.price}
                </div>

                {/* Quick Actions */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex gap-2">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="flex-1 bg-white text-[#1a1a1a] py-3 text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#c9a86c] hover:text-white transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {t('products.add_to_cart')}
                  </button>
                  <button className="w-12 bg-white text-[#1a1a1a] flex items-center justify-center hover:bg-[#c9a86c] hover:text-white transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="text-sm font-medium mb-2 group-hover:text-[#c9a86c] transition-colors">
                  {t(product.nameKey)}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-[#c9a86c] font-medium">
                    ¥{product.price}
                  </span>
                  <span className="text-[#6b6b6b] text-sm line-through">
                    ¥{product.originalPrice}
                  </span>
                </div>
                <div className="mt-2 text-xs text-[#6b6b6b]">
                  {product.rating} {t('products.reviews')}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 text-center sm:hidden">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-[#1a1a1a] hover:text-[#c9a86c] transition-colors"
          >
            {t('products.view_all')}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
