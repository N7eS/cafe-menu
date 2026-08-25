'use client';

import { useState, useEffect } from 'react';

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

const defaultMenuData: MenuItem[] = [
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
  const [menuData, setMenuData] = useState<MenuItem[]>(defaultMenuData);

  useEffect(() => {
    const savedMenu = localStorage.getItem('cafe_menu_items');
    if (savedMenu) {
      try {
        setMenuData(JSON.parse(savedMenu));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);
  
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
    allCategory: lang === 'ar' ? '🌟 الكل' : '🌟 All',
    popular: lang === 'ar' ? 'الأكثر طلباً 🔥' : 'Most Popular 🔥',
    addToOrder: lang === 'ar' ? 'أضف للطلب 🛒' : 'Add to Order 🛒',
    currency: lang === 'ar' ? 'د.ك' : 'KWD',
    backToAll: lang === 'ar' ? '← الرجوع لكل القائمة' : '← Back to all menu',
    footerText: lang === 'ar' ? 'Made By' : 'Made by',
  };

  const filteredItems = menuData.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const itemName = lang === 'ar' ? item.nameAr : item.nameEn;
    const matchesSearch = itemName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const selectedCategoryObj = categories.find(c => c.id === activeCategory);

  return (
    <main 
      dir={lang === 'ar' ? 'rtl' : 'ltr'} 
      className="min-h-screen bg-[#13151b] text-slate-100 font-sans p-4 md:p-8 selection:bg-[#c5a059] selection:text-[#13151b]"
    >
      <div className="max-w-4xl mx-auto flex justify-end mb-4">
        <button
          onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
          className="bg-[#1b1f28] border border-[#262c38] text-[#d4af37] px-4 py-1.5 rounded-xl text-xs font-bold transition hover:bg-[#242b38]"
        >
          {lang === 'ar' ? 'English' : 'العربية'}
        </button>
      </div>

      <header className="text-center space-y-3 mb-6">
        <h1 className="text-2xl md:text-4xl font-black text-[#d4af37] tracking-wide">{t.title}</h1>
        <p className="text-xs md:text-sm text-slate-400">{t.subtitle}</p>
        
        <div className="max-w-md mx-auto mt-4 px-2">
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1b1f28] border border-[#262c38] rounded-2xl px-4 py-3 text-sm text-white text-center focus:border-[#c5a059] outline-none transition shadow-inner placeholder:text-slate-500"
          />
        </div>
      </header>

      {/* Categories Bar (Grid on mobile to avoid horizontal scrolling) */}
      <div className="max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-5 gap-2 px-2 pb-6 mb-6">
        <button
          onClick={() => setActiveCategory('all')}
          className={`py-3 px-3 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-1 shadow-md ${
            activeCategory === 'all'
              ? 'bg-[#c5a059] text-[#13151b]'
              : 'bg-[#1b1f28] text-slate-300 hover:text-white border border-[#262c38]'
          }`}
        >
          {t.allCategory}
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`py-3 px-3 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-1 shadow-md ${
              activeCategory === cat.id
                ? 'bg-[#c5a059] text-[#13151b]'
                : 'bg-[#1b1f28] text-slate-300 hover:text-white border border-[#262c38]'
            }`}
          >
            {lang === 'ar' ? cat.nameAr : cat.nameEn}
          </button>
        ))}
      </div>

      {/* Back Button if a specific category is selected */}
      {activeCategory !== 'all' && (
        <div className="max-w-3xl mx-auto mb-6 px-2 flex justify-between items-center bg-[#1b1f28] border border-[#262c38] p-3 rounded-2xl">
          <span className="text-xs text-[#d4af37] font-bold">
            عرض قسم: {selectedCategoryObj ? (lang === 'ar' ? selectedCategoryObj.nameAr : selectedCategoryObj.nameEn) : ''}
          </span>
          <button
            onClick={() => setActiveCategory('all')}
            className="text-xs font-bold bg-[#242b38] hover:bg-[#c5a059] hover:text-[#13151b] text-slate-200 px-3 py-1.5 rounded-xl transition"
          >
            {t.backToAll}
          </button>
        </div>
      )}

      {/* Menu Grid */}
      <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 px-2">
        {filteredItems.length === 0 ? (
          <div className="col-span-full text-center py-12 text-slate-500 text-xs">
            لا توجد منتجات في هذا القسم حالياً...
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-[#1b1f28] border border-[#262c38] rounded-3xl p-5 flex flex-col justify-between shadow-xl relative group hover:border-[#c5a059]/60 transition duration-300"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  {item.popular ? (
                    <span className="bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#d4af37] text-[10px] font-bold px-2.5 py-0.5 rounded-lg">
                      {t.popular}
                    </span>
                  ) : (
                    <span></span>
                  )}
                  <span className="text-[#d4af37] font-black text-sm whitespace-nowrap">
                    {Number(item.price).toFixed(3)} {t.currency}
                  </span>
                </div>

                <h2 className="font-black text-base text-white tracking-tight">
                  {lang === 'ar' ? item.nameAr : item.nameEn}
                </h2>

                <p className="text-xs text-slate-400 leading-relaxed min-h-[30px]">
                  {lang === 'ar' ? (item.descAr || 'لا يوجد وصف متاح') : (item.descEn || 'No description available')}
                </p>
              </div>

              <button
                onClick={() => alert(lang === 'ar' ? `تمت إضافة ${item.nameAr} إلى طلبك` : `Added ${item.nameEn} to your order`)}
                className="mt-5 w-full bg-[#242b38] hover:bg-[#c5a059] hover:text-[#13151b] text-slate-200 font-bold py-2.5 rounded-xl text-xs transition border border-[#2f3748]"
              >
                {t.addToOrder}
              </button>
            </div>
          ))
        )}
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