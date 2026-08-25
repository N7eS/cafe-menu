'use client';

import { useState } from 'react';

interface MenuItem {
  id: number;
  nameAr: string;
  nameEn: string;
  category: string;
  price: number;
  descAr: string;
  descEn: string;
  popular?: boolean;
}

const initialMenuData: MenuItem[] = [
  {
    id: 1,
    nameAr: 'شيشة تفاحتين فاخرة',
    nameEn: 'Luxury Double Apple Shisha',
    category: 'shisha',
    price: 4.500,
    descAr: 'معسل فاخر مع رأس نظيف وخدمة تبديل الفحم المستمرة',
    descEn: 'Premium flavored shisha with a clean head and continuous coal replacement service',
    popular: true,
  },
  {
    id: 2,
    nameAr: 'شيشة ليمون بالنعناع',
    nameEn: 'Lemon Mint Shisha',
    category: 'shisha',
    price: 4.500,
    descAr: 'نكهة منعشة ومميزة لجلسات الراحة',
    descEn: 'Refreshing and distinct flavor for relaxing sessions',
  },
  {
    id: 3,
    nameAr: 'قهوة تركية على الصاج',
    nameEn: 'Traditional Turkish Coffee',
    category: 'hot',
    price: 1.750,
    descAr: 'قهوة مختصة محضرة بالطريقة التقليدية الأصيلة',
    descEn: 'Specialty coffee prepared in the authentic traditional way',
    popular: true,
  },
  {
    id: 4,
    nameAr: 'موهيتو بلو كوراكاو',
    nameEn: 'Blue Curaçao Mojito',
    category: 'cold',
    price: 2.250,
    descAr: 'فواكه طازجة مع النعناع والثلج الصافي والصودا',
    descEn: 'Fresh fruits with mint, pure ice, and sparkling soda',
  },
];

export default function CafeMenu() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [menuData] = useState<MenuItem[]>(initialMenuData);
  
  const categories = [
    { id: 'shisha', nameAr: '💨 الشيشة', nameEn: '💨 Shisha' },
    { id: 'hot', nameAr: '☕ مشروبات ساخنة', nameEn: '☕ Hot Drinks' },
    { id: 'cold', nameAr: '🥤 مشروبات باردة', nameEn: '🥤 Cold Drinks' },
    { id: 'desserts', nameAr: '🍰 حلى ومأكولات', nameEn: '🍰 Desserts' },
  ];

  const t = {
    title: lang === 'ar' ? 'مقهى القطان' : 'Royal Luxury Café',
    subtitle: lang === 'ar' ? 'استمتع بأفضل الجلسات والنكهات الحصرية' : 'Enjoy the finest sessions and exclusive flavors',
    searchPlaceholder: lang === 'ar' ? 'ابحث عن طلبك المفضل...' : 'Search for your favorite item...',
    allCategory: lang === 'ar' ? 'الكل' : 'All',
    popular: lang === 'ar' ? 'الأكثر طلباً 🔥' : 'Most Popular 🔥',
    addToOrder: lang === 'ar' ? 'أضف للطلب 🛒' : 'Add to Order 🛒',
    currency: lang === 'ar' ? 'د.ك' : 'KWD',
    footerText: lang === 'ar' ? 'Made By' : 'Made by',
  };

  const filteredItems = menuData.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const itemName = lang === 'ar' ? item.nameAr : item.nameEn;
    const matchesSearch = itemName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main 
      dir={lang === 'ar' ? 'rtl' : 'ltr'} 
      className="min-h-screen bg-[#13151b] text-slate-100 font-sans p-4 md:p-8 selection:bg-[#c5a059] selection:text-[#13151b]"
    >
      <div className="max-w-6xl mx-auto flex justify-end mb-4">
        <button
          onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
          className="bg-[#1b1f28] border border-[#262c38] text-[#d4af37] px-4 py-1.5 rounded-xl text-xs font-bold transition hover:bg-[#242b38]"
        >
          {lang === 'ar' ? 'English' : 'العربية'}
        </button>
      </div>

      <header className="text-center space-y-3 mb-8">
        <h1 className="text-2xl md:text-4xl font-black text-[#d4af37] tracking-wide">{t.title}</h1>
        <p className="text-xs md:text-sm text-slate-400">{t.subtitle}</p>
        
        <div className="max-w-md mx-auto mt-6">
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1b1f28] border border-[#262c38] rounded-2xl px-4 py-3.5 text-sm text-white text-center focus:border-[#c5a059] outline-none transition shadow-inner placeholder:text-slate-500"
          />
        </div>
      </header>

      <div className="flex justify-center gap-2 overflow-x-auto pb-4 mb-8">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap shadow-md ${
            activeCategory === 'all'
              ? 'bg-[#c5a059] text-[#13151b]'
              : 'bg-[#1b1f28] text-slate-400 hover:text-white border border-[#262c38]'
          }`}
        >
          {t.allCategory}
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap shadow-md ${
              activeCategory === cat.id
                ? 'bg-[#c5a059] text-[#13151b]'
                : 'bg-[#1b1f28] text-slate-400 hover:text-white border border-[#262c38]'
            }`}
          >
            {lang === 'ar' ? cat.nameAr : cat.nameEn}
          </button>
        ))}
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-[#1b1f28] border border-[#262c38] rounded-3xl p-5 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-[#c5a059]/60 transition duration-300"
          >
            {item.popular && (
              <span className={`absolute top-4 ${lang === 'ar' ? 'right-4' : 'left-4'} bg-[#c5a059] text-[#13151b] text-[10px] font-black px-3 py-1 rounded-full z-10 shadow`}>
                {t.popular}
              </span>
            )}
            
            <div className="space-y-4">
              <div className="h-44 bg-[#14171f] rounded-2xl flex items-center justify-center text-slate-600 border border-[#262c38]/80 group-hover:scale-[1.02] transition duration-300">
                <span className="text-xs text-slate-500 font-medium">{lang === 'ar' ? 'صورة المنتج' : 'Item Image'}</span>
              </div>

              <div className="flex justify-between items-start gap-2">
                <h2 className="font-black text-lg text-white tracking-tight">
                  {lang === 'ar' ? item.nameAr : item.nameEn}
                </h2>
                <span className="text-[#d4af37] font-black text-base whitespace-nowrap">
                  {item.price.toFixed(3)} {t.currency}
                </span>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                {lang === 'ar' ? item.descAr : item.descEn}
              </p>
            </div>

            <button
              onClick={() => alert(lang === 'ar' ? `تمت إضافة ${item.nameAr} إلى طلبك` : `Added ${item.nameEn} to your order`)}
              className="mt-6 w-full bg-[#242b38] hover:bg-[#c5a059] hover:text-[#13151b] text-slate-200 font-bold py-3 rounded-xl text-xs transition border border-[#2f3748] shadow"
            >
              {t.addToOrder}
            </button>
          </div>
        ))}
      </div>

      <footer className="text-center py-8 text-xs text-slate-500 border-t border-[#222632] mt-16">
        {t.footerText}{' '}
        <a 
          href="https://na9er.net" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-[#d4af37] font-bold hover:underline"
        >
          Tech idea
        </a>
      </footer>
    </main>
  );
}