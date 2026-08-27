'use client';

import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';

interface MenuItem {
  id: number;
  nameAr: string;
  nameEn: string;
  category: string;
  price: number;
  descAr?: string;
  descEn?: string;
  popular?: boolean;
}

export default function CafeMenu() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [activeCategory, setActiveCategory] = useState<string>('all'); 
  const [searchQuery, setSearchQuery] = useState('');
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // جلب البيانات من Supabase سحابياً لكل الزوار
  useEffect(() => {
    async function fetchMenu() {
      try {
        const { data, error } = await supabase
          .from('menu_items')
          .select('*')
          .order('id', { ascending: true });

        if (error) {
          console.error('Error fetching menu:', error);
        } else if (data) {
          setMenuItems(data);
        }
      } catch (err) {
        console.error('Unexpected error:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchMenu();
  }, []);
  
  const categories = [
    { id: 'juices', nameAr: '🍹 العصائر', nameEn: '🍹 Juices' },
    { id: 'hot', nameAr: '☕ مشروبات ساخنة', nameEn: '☕ Hot Drinks' },
    { id: 'cold', nameAr: '🥤 مشروبات باردة', nameEn: '🥤 Cold Drinks' },
    { id: 'cocktails', nameAr: '🍸 الكوكتيل', nameEn: '🍸 Cocktails' },
    { id: 'desserts', nameAr: '🍰 الحلويات', nameEn: '🍰 Desserts' },
    { id: 'shisha', nameAr: '💨 الشيشة', nameEn: '💨 Shisha' },
  ];

  const t = {
    title: lang === 'ar' ? 'مطعم ومقهى ديغول' : 'De Gaulle Restaurant & Café',
    subtitle: lang === 'ar' ? 'استمتع بأفضل الجلسات والنكهات الحصرية' : 'Enjoy the finest sessions and exclusive flavors',
    googleMapText: lang === 'ar' ? 'قيمنا في قوقل ماب' : 'Rate us on Google Maps',
    googleMapUrl: 'https://maps.app.goo.gl/7QffcHsFMzjwW6i99',
    searchPlaceholder: lang === 'ar' ? 'ابحث عن طلبك المفضل...' : 'Search for your favorite item...',
    allCategory: lang === 'ar' ? 'الكل' : 'All',
    popular: lang === 'ar' ? 'الأكثر طلباً 🔥' : 'Most Popular 🔥',
    currency: lang === 'ar' ? 'د.ك' : 'KWD',
    footerText: lang === 'ar' ? 'Made By' : 'Made by',
  };

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const itemName = lang === 'ar' ? item.nameAr : item.nameEn;
    const matchesSearch = itemName?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const selectedCategoryObj = categories.find(c => c.id === activeCategory);

  return (
    <main 
      dir={lang === 'ar' ? 'rtl' : 'ltr'} 
      className={`min-h-screen font-sans p-4 md:p-8 transition-colors duration-300 ${
        theme === 'light' 
          ? 'bg-[#f8f9fc] text-slate-800' 
          : 'bg-[#13151b] text-slate-100'
      }`}
    >
      <div className="max-w-3xl mx-auto flex justify-end items-center mb-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className={`border px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm ${
              theme === 'light' ? 'bg-white border-slate-200 text-slate-700' : 'bg-[#1b1f28] border-[#262c38] text-[#d4af37]'
            }`}
          >
            {theme === 'light' ? '🌙 وضع ليلي' : '☀️ وضع فاتح'}
          </button>
          <button
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            className={`border px-3 py-1.5 rounded-xl text-xs font-bold transition shadow-sm ${
              theme === 'light' ? 'bg-white border-slate-200 text-slate-700' : 'bg-[#1b1f28] border-[#262c38] text-[#d4af37]'
            }`}
          >
            {lang === 'ar' ? 'English' : 'العربية'}
          </button>
        </div>
      </div>

      <header className="text-center space-y-3 mb-6">
        <h1 className={`text-2xl md:text-4xl font-black tracking-wide ${theme === 'light' ? 'text-slate-900' : 'text-[#d4af37]'}`}>
          {t.title}
        </h1>
        <p className={`text-xs md:text-sm ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
          {t.subtitle}
        </p>
        
        <div>
          <a
            href={t.googleMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-xs md:text-sm font-bold hover:underline inline-flex items-center gap-1 transition ${
              theme === 'light' ? 'text-amber-700' : 'text-[#d4af37]'
            }`}
          >
            {t.googleMapText} 📍
          </a>
        </div>
        
        <div className="max-w-md mx-auto mt-4 px-2">
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full border rounded-2xl px-4 py-3 text-sm text-center outline-none transition shadow-sm ${
              theme === 'light'
                ? 'bg-white border-slate-200 text-slate-800 focus:border-amber-500'
                : 'bg-[#1b1f28] border-[#262c38] text-white focus:border-[#c5a059]'
            }`}
          />
        </div>
      </header>

      {/* Categories Bar */}
      <div className="max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-2 px-2 pb-6 mb-6">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`py-3 px-3 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-1 shadow-sm ${
              activeCategory === cat.id
                ? (theme === 'light' ? 'bg-slate-900 text-white' : 'bg-[#c5a059] text-[#13151b]')
                : (theme === 'light' ? 'bg-white text-slate-600 border border-slate-200' : 'bg-[#1b1f28] text-slate-300 border border-[#262c38]')
            }`}
          >
            {lang === 'ar' ? cat.nameAr : cat.nameEn}
          </button>
        ))}
        <button
          onClick={() => setActiveCategory('all')}
          className={`py-3 px-3 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-1 shadow-sm col-span-2 sm:col-span-3 ${
            activeCategory === 'all'
              ? (theme === 'light' ? 'bg-slate-900 text-white' : 'bg-[#c5a059] text-[#13151b]')
              : (theme === 'light' ? 'bg-white text-slate-600 border border-slate-200' : 'bg-[#1b1f28] text-slate-300 border border-[#262c38]')
          }`}
        >
          {t.allCategory}
        </button>
      </div>

      <div className="max-w-3xl mx-auto mb-6 px-2">
        <h2 className={`text-sm font-bold flex items-center gap-2 ${theme === 'light' ? 'text-slate-700' : 'text-[#d4af37]'}`}>
          <span>📍</span> 
          {activeCategory === 'all' ? (lang === 'ar' ? 'جميع المنتجات' : 'All Items') : (selectedCategoryObj ? (lang === 'ar' ? selectedCategoryObj.nameAr : selectedCategoryObj.nameEn) : '')}
        </h2>
      </div>

      <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 px-2">
        {loading ? (
          <div className="col-span-full text-center py-12 text-slate-400 text-xs">
            {lang === 'ar' ? 'جاري تحميل المنيو...' : 'Loading menu...'}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="col-span-full text-center py-12 text-slate-400 text-xs">
            {lang === 'ar' ? 'لا توجد منتجات في هذا القسم حالياً...' : 'No items available in this category...'}
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className={`border rounded-3xl p-5 flex flex-col justify-between shadow-sm transition duration-300 ${
                theme === 'light' ? 'bg-white border-slate-200' : 'bg-[#1b1f28] border-[#262c38]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  {item.popular ? (
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-lg border ${
                      theme === 'light' ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-[#c5a059]/15 border-[#c5a059]/30 text-[#d4af37]'
                    }`}>
                      {t.popular}
                    </span>
                  ) : <span></span>}
                  <span className={`font-black text-sm whitespace-nowrap ${theme === 'light' ? 'text-amber-700' : 'text-[#d4af37]'}`}>
                    {Number(item.price).toFixed(3)} {t.currency}
                  </span>
                </div>
                <h3 className={`font-black text-base tracking-tight ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  {lang === 'ar' ? item.nameAr : item.nameEn}
                </h3>
                {(item.descAr || item.descEn) && (
                  <p className={`text-xs ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                    {lang === 'ar' ? item.descAr : item.descEn}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <footer className={`text-center py-8 text-xs border-t mt-16 ${theme === 'light' ? 'text-slate-400 border-slate-200' : 'text-slate-500 border-[#222632]'}`}>
        {t.footerText}{' '}
        <a href="https://na9er.net" target="_blank" rel="noopener noreferrer" className={`font-bold hover:underline ${theme === 'light' ? 'text-slate-800' : 'text-[#d4af37]'}`}>
          Tech idea
        </a>
      </footer>
    </main>
  );
}