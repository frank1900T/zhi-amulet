import { useState, useEffect } from 'react';
import { X, Truck, Gift, RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const announcements = [
  { icon: Truck, key: 'announcements.0' },
  { icon: Gift, key: 'announcements.1' },
  { icon: RotateCcw, key: 'announcements.2' },
];

export default function AnnouncementBar() {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  const CurrentIcon = announcements[currentIndex].icon;

  return (
    <div className="bg-[#2c2c2c] text-white py-2.5 px-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <div className="flex items-center gap-2 text-xs tracking-wide animate-fade-in">
          <CurrentIcon className="w-3.5 h-3.5" />
          <span>{t(announcements[currentIndex].key)}</span>
        </div>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
