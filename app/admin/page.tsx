'use client';

import { useState, useEffect } from 'react';
import { supabase } from '.././lib/supabase';

interface MenuItem {
  id?: number;
  nameAr: string;
  nameEn: string;
  category: string;
  price: number;
  descAr?: string;
  descEn?: string;
  popular?: boolean;
}

const defaultMenu: MenuItem[] = [
  // العصائر (juices)
  { nameAr: 'ليمون', nameEn: 'Lemon', category: 'juices', price: 1.250 },
  { nameAr: 'ليمون نعناع', nameEn: 'Lemon Mint', category: 'juices', price: 1.250 },
  { nameAr: 'برتقال', nameEn: 'Orange', category: 'juices', price: 1.250 },
  { nameAr: 'بطيخ (الجح)', nameEn: 'Watermelon', category: 'juices', price: 1.250 },
  { nameAr: 'شمام', nameEn: 'Cantaloupe', category: 'juices', price: 1.250 },
  { nameAr: 'موز', nameEn: 'Banana', category: 'juices', price: 1.250 },
  { nameAr: 'جزر', nameEn: 'Carrot', category: 'juices', price: 1.250 },
  { nameAr: 'تفاح', nameEn: 'Apple', category: 'juices', price: 1.250 },
  { nameAr: 'كيوي', nameEn: 'Kiwi', category: 'juices', price: 1.250 },
  { nameAr: 'كركديه', nameEn: 'Hibiscus', category: 'juices', price: 1.250 },
  { nameAr: 'فراولة', nameEn: 'Strawberry', category: 'juices', price: 1.250 },
  { nameAr: 'مانجو', nameEn: 'Mango', category: 'juices', price: 1.250 },
  { nameAr: 'بيدان', nameEn: 'Badan', category: 'juices', price: 1.250 },
  { nameAr: 'فيمتو', nameEn: 'Vimto', category: 'juices', price: 1.250 },
  { nameAr: 'أناناس', nameEn: 'Pineapple', category: 'juices', price: 1.500 },
  { nameAr: 'أفوكادو', nameEn: 'Avocado', category: 'juices', price: 1.500 },
  { nameAr: 'رمان', nameEn: 'Pomegranate', category: 'juices', price: 1.500 },

  // المشروبات الساخنة (hot)
  { nameAr: 'شاي / شاي أخضر', nameEn: 'Tea / Green Tea', category: 'hot', price: 0.500 },
  { nameAr: 'شاي مع حليب', nameEn: 'Tea with Milk', category: 'hot', price: 0.650 },
  { nameAr: 'كرك', nameEn: 'Karak Tea', category: 'hot', price: 0.650 },
  { nameAr: 'حليب حار', nameEn: 'Hot Milk', category: 'hot', price: 0.650 },
  { nameAr: 'خلطة أعشاب', nameEn: 'Herbal Mix', category: 'hot', price: 0.650 },
  { nameAr: 'لومي، زعتر، مرميه', nameEn: 'Lumi, Thyme, Sage', category: 'hot', price: 0.650 },
  { nameAr: 'حلبة', nameEn: 'Fenugreek', category: 'hot', price: 0.650 },
  { nameAr: 'دارسين', nameEn: 'Cinnamon', category: 'hot', price: 0.650 },
  { nameAr: 'زنجبيل', nameEn: 'Ginger', category: 'hot', price: 0.650 },
  { nameAr: 'ليمون', nameEn: 'Lemon', category: 'hot', price: 0.650 },
  { nameAr: 'نعناع', nameEn: 'Mint', category: 'hot', price: 0.650 },
  { nameAr: 'كركديه', nameEn: 'Hibiscus', category: 'hot', price: 0.650 },
  { nameAr: 'شاي ملكي', nameEn: 'Royal Tea', category: 'hot', price: 0.650 },
  { nameAr: 'سحلب', nameEn: 'Sahlab', category: 'hot', price: 0.750 },
  { nameAr: 'شاي مغربي', nameEn: 'Moroccan Tea', category: 'hot', price: 1.500 },
  { nameAr: 'غوري الشاي', nameEn: 'Tea Pot', category: 'hot', price: 1.500 },
  { nameAr: 'اسبريسو', nameEn: 'Espresso', category: 'hot', price: 1.000 },
  { nameAr: 'اسبريسو دبل', nameEn: 'Double Espresso', category: 'hot', price: 1.250 },
  { nameAr: 'كابتشينو', nameEn: 'Cappuccino', category: 'hot', price: 1.000 },
  { nameAr: 'أمريكانو مع الحليب', nameEn: 'Cafe Americano with Milk', category: 'hot', price: 1.250 },
  { nameAr: 'أمريكانو', nameEn: 'Americano', category: 'hot', price: 1.000 },
  { nameAr: 'الشوكولاتة الساخنة', nameEn: 'Hot Chocolate', category: 'hot', price: 1.000 },
  { nameAr: 'القهوة التركية', nameEn: 'Turkish Coffee', category: 'hot', price: 1.000 },
  { nameAr: 'القهوة التركية دبل', nameEn: 'Double Turkish Coffee', category: 'hot', price: 1.500 },
  { nameAr: 'القهوة الفرنسية', nameEn: 'French Coffee', category: 'hot', price: 1.000 },
  { nameAr: 'القهوة الفرنسية دبل', nameEn: 'Double French Coffee', category: 'hot', price: 1.500 },
  { nameAr: 'نسكافية', nameEn: 'Nescafe', category: 'hot', price: 1.000 },
  { nameAr: 'نسكافية مع الحليب', nameEn: 'Nescafe with Milk', category: 'hot', price: 1.250 },
  { nameAr: 'قهوة عربية', nameEn: 'Arabic Coffee', category: 'hot', price: 1.500 },

  // المشروبات الباردة والمياه (cold)
  { nameAr: 'ماء', nameEn: 'Water', category: 'cold', price: 0.250 },
  { nameAr: 'مشروبات غازية', nameEn: 'Soft Drinks', category: 'cold', price: 0.350 },
  { nameAr: 'بيريه', nameEn: 'Perrier', category: 'cold', price: 1.000 },
  { nameAr: 'پريبيكان', nameEn: 'Pribican', category: 'cold', price: 1.000 },
  { nameAr: 'الروضتين ماء غازي', nameEn: 'Al Rawdatain Sparkling Water', category: 'cold', price: 1.000 },
  { nameAr: 'سوبر', nameEn: 'Super', category: 'cold', price: 0.500 },

  // الكوكتيل (cocktails)
  { nameAr: 'امبراطور', nameEn: 'Emperor', descAr: 'مانجو، ايس كريم فانيلا، صوص الكاكاو', category: 'cocktails', price: 1.500, popular: true },
  { nameAr: 'عوار قلب', nameEn: 'Awar Ghalb', descAr: 'فراولة، ايس كريم فانيلا', category: 'cocktails', price: 1.500, popular: true },
  { nameAr: 'ديغول', nameEn: 'De Gaulle', descAr: 'أفوكادو، فراولة، المانجو مع ايس كريم الفراولة', category: 'cocktails', price: 1.750, popular: true },
  { nameAr: 'مناعة', nameEn: 'Immunity', descAr: 'تفاح، شمام، برتقال', category: 'cocktails', price: 1.750 },
  { nameAr: 'الطاقة', nameEn: 'Energy', descAr: 'افوكادو، عسل، تمر، مكسرات، موز', category: 'cocktails', price: 1.750 },
  { nameAr: 'ملك شيك أوريو', nameEn: 'Oreo Milkshake', category: 'cocktails', price: 1.750 },
  { nameAr: 'ملك شيك سنيكرز', nameEn: 'Snickers Milkshake', category: 'cocktails', price: 1.750 },
  { nameAr: 'ملك شيك فانيلا', nameEn: 'Vanilla Milkshake', category: 'cocktails', price: 1.750 },

  // الحلويات (desserts)
  { nameAr: 'مهلبية', nameEn: 'Muhallebi', category: 'desserts', price: 0.750 },
  { nameAr: 'كريم كراميل', nameEn: 'Crème Caramel', category: 'desserts', price: 0.750 },
  { nameAr: 'كيكة ديغول', nameEn: 'De Gaulle Cake', descAr: 'طبقات من البسكويت وكريمة ديغول المميزة', category: 'desserts', price: 1.000, popular: true },
  { nameAr: 'كيكة براوني', nameEn: 'Brownie Cake', descAr: 'كيكة البراوني مع الايسكريم الكراميل', category: 'desserts', price: 1.250 },
  { nameAr: 'سلطة فواكه اكزوتك', nameEn: 'Exotic Fruit Salad', descAr: 'قطع من الفواكه، شراب ماء الورد، أوراق النعناع وايس كريم الفانيلا', category: 'desserts', price: 1.500 },
  { nameAr: 'طبق فواكه', nameEn: 'Fruit Platter', descAr: 'تشكيلة من الفواكه الموسمية المقطعه', category: 'desserts', price: 2.000 },
  { nameAr: 'بوب كورن', nameEn: 'Popcorn', category: 'desserts', price: 1.000 },

  // الشيشة (shisha)
  { nameAr: 'تفاحتين', nameEn: 'Double Apple', category: 'shisha', price: 1.500 },
  { nameAr: 'نعناع', nameEn: 'Mint', category: 'shisha', price: 1.500 },
  { nameAr: 'برتقال', nameEn: 'Orange', category: 'shisha', price: 1.500 },
  { nameAr: 'خمس نجوم', nameEn: 'Five Stars', category: 'shisha', price: 1.500 },
  { nameAr: 'شمام', nameEn: 'Cantaloupe', category: 'shisha', price: 1.500 },
  { nameAr: 'عنب', nameEn: 'Grape', category: 'shisha', price: 1.500 },
  { nameAr: 'عنب فاخر', nameEn: 'Luxury Grape', category: 'shisha', price: 2.000 },
  { nameAr: 'كرز', nameEn: 'Cherry', category: 'shisha', price: 1.500 },
  { nameAr: 'فراولة', nameEn: 'Strawberry', category: 'shisha', price: 1.500 },
  { nameAr: 'اسكندراني', nameEn: 'Iskandarani', category: 'shisha', price: 1.500 },
  { nameAr: 'كابتشينو', nameEn: 'Cappuccino', category: 'shisha', price: 1.500 },
  { nameAr: 'مانجو', nameEn: 'Mango', category: 'shisha', price: 1.500 },
  { nameAr: 'توت', nameEn: 'Blueberry', category: 'shisha', price: 1.500 },
  { nameAr: 'تبديل راس', nameEn: 'Change Head', category: 'shisha', price: 1.000 },
  { nameAr: 'زغلول / سلوم', nameEn: 'Zaghloul / Salloum', category: 'shisha', price: 1.500 },
  { nameAr: 'تبديل راس', nameEn: 'Change Head (Zaghloul)', category: 'shisha', price: 0.750 },
  { nameAr: 'راس إماراتي / تركي', nameEn: 'Emirati / Turkish Head', descAr: 'أواي بديل نفس النوعية', category: 'shisha', price: 2.000 },
  { nameAr: 'تبديل راس', nameEn: 'Change Head', category: 'shisha', price: 1.500 },
  { nameAr: 'خلطة نوعين معسل', nameEn: 'Mix Two Flavors', category: 'shisha', price: 1.500 },
  { nameAr: 'تبديل راس', nameEn: 'Change Head', category: 'shisha', price: 1.000 },
  { nameAr: 'اضافة ليمون وثَلج', nameEn: 'Add Lemon & Ice', category: 'shisha', price: 0.250 },
  { nameAr: 'هوز طبي', nameEn: 'Medical Hose', category: 'shisha', price: 0.250 },
];

export default function AdminPage() {
  // 🔐 حدد كلمة السر الخاصة بالادمن هنا (يمكنك تغييرها في أي وقت)
  const ADMIN_PASSWORD = "98986262"; 

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');

  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  // فورم إضافة / تعديل
  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [category, setCategory] = useState('juices');
  const [price, setPrice] = useState('');
  const [descAr, setDescAr] = useState('');
  const [popular, setPopular] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    // التحقق هل تم تسجيل الدخول مسبقاً في الجلسة الحالية
    const auth = sessionStorage.getItem('degaulle_admin_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
      fetchItems();
    }
  }, []);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('degaulle_admin_auth', 'true');
      fetchItems();
    } else {
      alert('كلمة المرور غير صحيحة!');
      setPasswordInput('');
    }
  }

  async function fetchItems() {
    setLoading(true);
    const { data, error } = await supabase.from('menu_items').select('*').order('id', { ascending: true });
    if (error) console.error(error);
    else if (data) setItems(data);
    setLoading(false);
  }

  async function handleSeedAll() {
    if (!confirm('هل تريد إضافة جميع منتجات المنيو الأصلية إلى قاعدة البيانات دفعة واحدة؟')) return;
    setSeeding(true);
    const { error } = await supabase.from('menu_items').insert(defaultMenu);
    if (error) alert('خطأ: ' + error.message);
    else {
      alert('تمت إضافة جميع منتجات المنيو بنجاح! 🎉');
      fetchItems();
    }
    setSeeding(false);
  }

  async function handleSaveItem(e: React.FormEvent) {
    e.preventDefault();
    if (!nameAr || !price) {
      alert('الرجاء إدخال الاسم والسعر على الأقل');
      return;
    }

    if (editingItem && editingItem.id) {
      const { error } = await supabase.from('menu_items').update({
        nameAr,
        nameEn: nameEn || nameAr,
        category,
        price: parseFloat(price),
        descAr,
        popular
      }).eq('id', editingItem.id);

      if (error) alert('خطأ في التحديث: ' + error.message);
      else {
        alert('تم تعديل المنتج بنجاح');
        resetForm();
        fetchItems();
      }
    } else {
      const { error } = await supabase.from('menu_items').insert([{
        nameAr,
        nameEn: nameEn || nameAr,
        category,
        price: parseFloat(price),
        descAr,
        popular
      }]);

      if (error) alert('خطأ في الإضافة: ' + error.message);
      else {
        alert('تمت إضافة المنتج بنجاح');
        resetForm();
        fetchItems();
      }
    }
  }

  function handleEditClick(item: MenuItem) {
    setEditingItem(item);
    setNameAr(item.nameAr);
    setNameEn(item.nameEn || '');
    setCategory(item.category);
    setPrice(item.price.toString());
    setDescAr(item.descAr || '');
    setPopular(item.popular || false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetForm() {
    setNameAr('');
    setNameEn('');
    setPrice('');
    setDescAr('');
    setPopular(false);
    setEditingItem(null);
  }

  async function togglePopular(item: MenuItem) {
    const newStatus = !item.popular;
    const { error } = await supabase.from('menu_items').update({ popular: newStatus }).eq('id', item.id);
    if (error) alert('خطأ: ' + error.message);
    else fetchItems();
  }

  async function handleDelete(id: number) {
    if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;
    const { error } = await supabase.from('menu_items').delete().eq('id', id);
    if (error) alert('خطأ في الحذف: ' + error.message);
    else fetchItems();
  }

  // إذا لم يتم تسجيل الدخول، اعرض شاشة إدخال كلمة المرور
  if (!isAuthenticated) {
    return (
      <main dir="rtl" className="min-h-screen bg-[#13151b] text-slate-100 flex items-center justify-center p-4 font-sans">
        <form onSubmit={handleLogin} className="bg-[#1b1f28] border border-[#262c38] p-8 rounded-3xl shadow-xl max-w-sm w-full space-y-6 text-center">
          <div>
            <h1 className="text-xl font-black text-[#d4af37]">لوحة تحكم مقهى ديغول 🔒</h1>
            <p className="text-xs text-slate-400 mt-1">الرجاء إدخال كلمة المرور للمتابعة</p>
          </div>
          
          <input
            type="password"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            placeholder="كلمة المرور..."
            className="w-full bg-[#13151b] border border-[#262c38] rounded-xl px-4 py-3 text-sm text-center text-white outline-none focus:border-[#c5a059]"
            autoFocus
          />

          <button
            type="submit"
            className="w-full bg-[#c5a059] hover:bg-[#b08d4c] text-[#13151b] font-black py-3 rounded-xl text-sm transition shadow-md"
          >
            دخول للوحة التحكم
          </button>

          <div className="pt-2">
            <a href="/" className="text-xs text-slate-500 hover:text-slate-300 underline">
              العودة إلى المنيو الرئيسي 🌐
            </a>
          </div>
        </form>
      </main>
    );
  }

  // واجهة لوحة التحكم الكاملة بعد تسجيل الدخول
  return (
    <main dir="rtl" className="min-h-screen bg-[#13151b] text-slate-100 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* رأس الصفحة */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-[#1b1f28] border border-[#262c38] p-6 rounded-3xl shadow-lg">
          <div>
            <h1 className="text-2xl font-black text-[#d4af37]">لوحة تحكم مقهى ديغول ⚙️</h1>
            <p className="text-xs text-slate-400 mt-1">إدارة المنتجات وتحديد الأكثر طلباً سحابياً</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={handleSeedAll}
              disabled={seeding}
              className="bg-[#c5a059] hover:bg-[#b08d4c] text-[#13151b] font-black px-4 py-3 rounded-2xl text-xs transition shadow-md disabled:opacity-50"
            >
              {seeding ? 'جاري الإضافة...' : '🚀 إدراج المنيو كامل'}
            </button>
            <a
              href="/"
              target="_blank"
              className="border border-[#262c38] bg-[#13151b] hover:bg-[#262c38] text-slate-300 font-bold px-4 py-3 rounded-2xl text-xs transition flex items-center"
            >
              المنيو 🌐
            </a>
            <button
              onClick={() => {
                sessionStorage.removeItem('degaulle_admin_auth');
                setIsAuthenticated(false);
              }}
              className="bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white px-4 py-3 rounded-2xl text-xs font-bold transition"
            >
              خروج 🚪
            </button>
          </div>
        </div>

        {/* نموذج الإضافة أو التعديل */}
        <form onSubmit={handleSaveItem} className="bg-[#1b1f28] border border-[#262c38] p-6 rounded-3xl shadow-lg space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-bold text-[#d4af37]">
              {editingItem ? '✏️ تعديل المنتج' : '➕ إضافة منتج جديد يدوياً'}
            </h2>
            {editingItem && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-slate-400 hover:text-white underline"
              >
                إلغاء التعديل
              </button>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">اسم المنتج (عربي)</label>
              <input
                type="text"
                value={nameAr}
                onChange={(e) => setNameAr(e.target.value)}
                placeholder="مثال: عصير برتقال"
                className="w-full bg-[#13151b] border border-[#262c38] rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-[#c5a059]"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">اسم المنتج (إنجليزي)</label>
              <input
                type="text"
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder="Orange Juice"
                className="w-full bg-[#13151b] border border-[#262c38] rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-[#c5a059]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">القسم</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#13151b] border border-[#262c38] rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-[#c5a059]"
              >
                <option value="juices">🍹 العصائر</option>
                <option value="hot">☕ مشروبات ساخنة</option>
                <option value="cold">🥤 مشروبات باردة ومياه</option>
                <option value="cocktails">🍸 الكوكتيل</option>
                <option value="desserts">🍰 الحلويات</option>
                <option value="shisha">💨 الشيشة</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">السعر (د.ك)</label>
              <input
                type="number"
                step="0.001"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="1.250"
                className="w-full bg-[#13151b] border border-[#262c38] rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-[#c5a059]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1">وصف المنتج (مكونات أو تفاصيل اختيارية)</label>
            <input
              type="text"
              value={descAr}
              onChange={(e) => setDescAr(e.target.value)}
              placeholder="مثال: قطع من الفواكه، ايس كريم..."
              className="w-full bg-[#13151b] border border-[#262c38] rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-[#c5a059]"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="popular"
              checked={popular}
              onChange={(e) => setPopular(e.target.checked)}
              className="w-4 h-4 accent-[#c5a059]"
            />
            <label htmlFor="popular" className="text-xs text-slate-300 font-bold cursor-pointer">
              تمييز كـ "الأكثر طلباً 🔥"
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-[#c5a059] hover:bg-[#b08d4c] text-[#13151b] font-black py-3 rounded-xl text-sm transition"
          >
            {editingItem ? 'حفظ التعديلات' : 'إضافة المنتج للقائمة السحابية'}
          </button>
        </form>

        {/* جدول المنتجات الحالية */}
        <div className="bg-[#1b1f28] border border-[#262c38] p-6 rounded-3xl shadow-lg space-y-4">
          <h2 className="text-sm font-bold text-[#d4af37]">📋 قائمة المنتجات المسجلة حالياً ({items.length})</h2>

          {loading ? (
            <p className="text-center text-xs text-slate-400 py-6">جاري تحميل المنتجات...</p>
          ) : items.length === 0 ? (
            <p className="text-center text-xs text-slate-400 py-6">
              لا توجد منتجات حالياً. اضغط على زر "إدراج المنيو كامل" بالأعلى!
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="border-b border-[#262c38] text-slate-400">
                    <th className="pb-3 px-2">الاسم</th>
                    <th className="pb-3 px-2">القسم</th>
                    <th className="pb-3 px-2">السعر</th>
                    <th className="pb-3 px-2">الأكثر طلباً 🔥</th>
                    <th className="pb-3 px-2 text-left">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#262c38]/50">
                  {items.map((item) => (
                    <tr key={item.id} className="hover:bg-[#13151b]/50 transition">
                      <td className="py-3 px-2 font-bold text-white">{item.nameAr}</td>
                      <td className="py-3 px-2 text-slate-400">{item.category}</td>
                      <td className="py-3 px-2 font-black text-[#d4af37]">{Number(item.price).toFixed(3)} د.ك</td>
                      <td className="py-3 px-2">
                        <button
                          onClick={() => togglePopular(item)}
                          className={`px-3 py-1 rounded-lg text-[10px] font-bold transition ${
                            item.popular 
                              ? 'bg-[#c5a059] text-[#13151b]' 
                              : 'bg-[#13151b] border border-[#262c38] text-slate-400 hover:text-white'
                          }`}
                        >
                          {item.popular ? '🔥 نشط' : 'إضافة للأكثر طلباً'}
                        </button>
                      </td>
                      <td className="py-3 px-2 text-left space-x-2 space-x-reverse">
                        <button
                          onClick={() => handleEditClick(item)}
                          className="bg-blue-500/20 text-blue-400 hover:bg-blue-500 hover:text-white px-3 py-1.5 rounded-lg transition text-[10px] font-bold"
                        >
                          تعديل
                        </button>
                        <button
                          onClick={() => handleDelete(item.id!)}
                          className="bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white px-3 py-1.5 rounded-lg transition text-[10px] font-bold"
                        >
                          حذف
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}