import { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Languages, User, Minus, Plus, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NavLink, Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const navItems = [
  { key: 'home', href: '/' },
  { key: 'jewelry', href: '/shop' },
  { key: 'meditation', href: '/meditation' },
  { key: 'about', href: '/about' },
  { key: 'blog', href: '/blog' },
  { key: 'contact', href: '/contact' },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { items, isOpen, toggleCart, setCartOpen, removeItem, updateQuantity, getTotalItems, getTotalPrice } = useCartStore();

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'zh' ? 'en' : 'zh';
    i18n.changeLanguage(nextLang);
  };

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-sm py-3 transition-all duration-300">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo - Left Aligned */}
          <Link
            to="/"
            className="flex items-center gap-3"
          >
            <img src="/logo.png" alt="Zen Jewelry Logo" className="w-12 h-12 object-contain" />
            <div className="flex flex-col items-start">
              <span
                className="text-2xl md:text-3xl font-light tracking-[0.2em] text-[#1a1a1a]"
                style={{ fontFamily: 'Cormorant Garamond, Noto Serif SC, serif' }}
              >
                {t('禅意饰界')}
              </span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#6b6b6b] mt-0.5">
                Zen Jewelry
              </span>
            </div>
          </Link>

          {/* Nav Links - Desktop (Center) */}
          <div className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navItems.map((item) => (
              <NavLink
                key={item.key}
                to={item.href}
                className={({ isActive }: { isActive: boolean }) =>
                  `text-sm transition-colors link-underline py-1 ${isActive ? 'text-[#c9a86c] font-medium' : 'text-[#1a1a1a] hover:text-[#c9a86c]'
                  }`
                }
                end={item.key === 'home'} // Ensure Home is only active on exact match
              >
                {t(`nav.${item.key}`)}
              </NavLink>
            ))}
          </div>

          {/* Actions - Right */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={toggleLanguage}
              className="p-2 hover:text-[#c9a86c] transition-colors flex items-center gap-1 text-sm font-medium"
              title={i18n.language === 'zh' ? 'Switch to English' : '切换至中文'}
            >
              <Languages className="w-5 h-5" />
              <span className="hidden sm:inline uppercase">{i18n.language === 'zh' ? 'EN' : '中'}</span>
            </button>
            <button className="p-2 hover:text-[#c9a86c] transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="hidden sm:block p-2 hover:text-[#c9a86c] transition-colors">
              <User className="w-5 h-5" />
            </button>

            {/* Cart Sheet */}
            <Sheet open={isOpen} onOpenChange={setCartOpen}>
              <SheetTrigger asChild>
                <button
                  className="p-2 hover:text-[#c9a86c] transition-colors relative"
                  onClick={toggleCart}
                >
                  <ShoppingBag className="w-5 h-5" />
                  {totalItems > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-[#c45c4a] rounded-full text-[10px] text-white flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-md bg-white">
                <SheetHeader>
                  <SheetTitle className="text-left text-xl" style={{ fontFamily: 'Cormorant Garamond, Noto Serif SC, serif' }}>
                    {t('cart.title')}
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-6 flex flex-col h-[calc(100vh-180px)]">
                  {items.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-[#6b6b6b]">
                      <ShoppingBag className="w-16 h-16 mb-4 opacity-30" />
                      <p>{t('cart.empty')}</p>
                      <p className="text-sm mt-2">{t('cart.empty_cta')}</p>
                    </div>
                  ) : (
                    <>
                      <div className="flex-1 overflow-auto">
                        {items.map((item) => (
                          <div key={item.id} className="flex gap-4 py-4 border-b border-[#e5e2dc]">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-20 h-20 object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="text-sm font-medium mb-1">{item.name}</h4>
                              <p className="text-[#c9a86c] font-medium">¥{item.price}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="w-6 h-6 border border-[#e5e2dc] flex items-center justify-center hover:border-[#c9a86c] transition-colors"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="w-8 text-center text-sm">{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="w-6 h-6 border border-[#e5e2dc] flex items-center justify-center hover:border-[#c9a86c] transition-colors"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                                <button
                                  onClick={() => removeItem(item.id)}
                                  className="ml-auto text-[#6b6b6b] hover:text-[#c45c4a] transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="pt-4 border-t border-[#e5e2dc]">
                        <div className="flex justify-between mb-4">
                          <span className="text-[#6b6b6b]">{t('cart.subtotal')}</span>
                          <span className="font-medium">¥{totalPrice.toFixed(2)}</span>
                        </div>
                        <button className="w-full py-3 bg-[#1a1a1a] text-white text-sm uppercase tracking-widest hover:bg-[#c9a86c] transition-colors">
                          {t('cart.checkout')}
                        </button>
                        <p className="text-xs text-center text-[#6b6b6b] mt-3">
                          {t('cart.shipping')}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>

            {/* Mobile Menu Button - Moved to Right */}
            <button
              className="lg:hidden p-2 text-[#1a1a1a]"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 lg:hidden ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />
      <div
        className={`fixed top-0 left-0 bottom-0 w-[80%] max-w-sm bg-white z-[60] transition-transform duration-300 ease-out lg:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="p-6">
          <div className="flex justify-end mb-8">
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <X className="w-6 h-6 text-[#1a1a1a]" />
            </button>
          </div>
          <div className="flex flex-col gap-6">
            {navItems.map((item) => (
              <NavLink
                key={item.key}
                to={item.href}
                className={({ isActive }: { isActive: boolean }) =>
                  `text-lg tracking-widest ${isActive ? 'text-[#c9a86c]' : 'text-[#1a1a1a]'}`
                }
                onClick={() => setIsMobileMenuOpen(false)}
                end={item.key === 'home'}
              >
                {t(`nav.${item.key}`)}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
