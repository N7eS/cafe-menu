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

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  
  const [categories] = useState([
    { id: 'shisha', nameAr: '💨 الشيشة', nameEn: '💨 Shisha' },
    { id: 'hot', nameAr: '☕ مشروبات ساخنة', nameEn: '☕ Hot Drinks' },
    { id: 'cold', nameAr: '🥤 مشروبات باردة', nameEn: '🥤 Cold Drinks' },
    { id: 'desserts', nameAr: '🍰 حلى ومأكولات', nameEn: '🍰 Desserts' },
  ]);

  const [menuData, setMenuData] = useState<MenuItem[]>(defaultMenuData);

  // حالة لتحديد ما إذا كنا نقوم بتعديل منتج حالي أم إضافة منتج جديد
  const [editingId, setEditingId] = useState<number | null>(null);

  const [newItem, setNewItem] = useState({
    nameAr: '',
    nameEn: '',
    category: 'shisha',
    price: 0,
    descAr: '',
    descEn: '',
    popular: false,
  });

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

  const updateMenuStorage = (updatedItems: MenuItem[]) => {
    setMenuData(updatedItems);
    localStorage.setItem('cafe_menu_items', JSON.stringify(updatedItems));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('كلمة المرور غير صحيحة');
    }
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.nameAr || !newItem.price) {
      alert('يرجى إدخال اسم المنتج والسعر على الأقل');
      return;
    }

    if (editingId !== null) {
      // تعديل منتج موجود مسبقاً
      const updated = menuData.map(item => 
        item.id === editingId ? { ...item, ...newItem } : item
      );
      updateMenuStorage(updated);
      setEditingId(null);
      alert('تم تحديث المنتج بنجاح! ✏️🚀');
    } else {
      // إضافة منتج جديد
      const item: MenuItem = {
        id: Date.now(),
        ...newItem,
      };
      const updated = [item, ...menuData];
      updateMenuStorage(updated);
      alert('تمت إضافة المنتج بنجاح وتحديث المنيو الرئيسي! 🚀');
    }

    // تصفير الحقول
    setNewItem({
      nameAr: '',
      nameEn: '',
      category: 'shisha',
      price: 0,
      descAr: '',
      descEn: '',
      popular: false,
    });
  };

  const handleEditClick = (item: MenuItem) => {
    setEditingId(item.id);
    setNewItem({
      nameAr: item.nameAr,
      nameEn: item.nameEn,
      category: item.category,
      price: item.price,
      descAr: item.descAr || '',
      descEn: item.descEn || '',
      popular: item.popular || false,
    });
    // التمرير لأعلى الصفحة لسهولة التعديل
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setNewItem({
      nameAr: '',
      nameEn: '',
      category: 'shisha',
      price: 0,
      descAr: '',
      descEn: '',
      popular: false,
    });
  };

  const handleDeleteItem = (id: number) => {
    if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
      const updated = menuData.filter(item => item.id !== id);
      updateMenuStorage(updated);
      if (editingId === id) {
        handleCancelEdit();
      }
    }
  };

  const togglePopular = (id: number) => {
    const updated = menuData.map(item => item.id === id ? { ...item, popular: !item.popular } : item);
    updateMenuStorage(updated);
  };

  if (!isAuthenticated) {
    return (
      <main dir="rtl" className="min-h-screen bg-[#13151b] text-slate-100 flex items-center justify-center p-4">
        <form onSubmit={handleLogin} className="bg-[#1b1f28] border border-[#262c38] p-8 rounded-3xl max-w-sm w-full space-y-4 text-center shadow-2xl">
          <h1 className="text-xl font-black text-[#d4af37]">لوحة التحكم الخاصة</h1>
          <p className="text-xs text-slate-400">أدخل كلمة المرور (الافتراضية: admin123)</p>
          <input 
            type="password"
            placeholder="كلمة المرور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#13151b] border border-[#262c38] rounded-xl px-4 py-3 text-center text-white outline-none focus:border-[#c5a059]"
          />
          <button type="submit" className="w-full bg-[#c5a059] text-[#13151b] font-bold py-3 rounded-xl text-xs transition">
            تسجيل الدخول 🔓
          </button>
        </form>
      </main>
    );
  }

  return (
    <main dir="rtl" className="min-h-screen bg-[#13151b] text-slate-100 p-4 md:p-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">
        
        <div className="flex justify-between items-center border-b border-[#262c38] pb-4">
          <h1 className="text-base md:text-xl font-black text-[#d4af37]">⚙️ لوحة إدارة المنتجات</h1>
          <a href="/" target="_blank" className="bg-[#242b38] hover:bg-[#2e3748] text-slate-300 hover:text-white px-3 py-2 rounded-xl text-xs font-bold transition">
            عرض المنيو للزوار 🌐
          </a>
        </div>

        {/* فورم الإضافة والتعديل */}
        <div className="bg-[#1b1f28] p-5 md:p-6 rounded-3xl border border-[#262c38] space-y-5 shadow-xl">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-sm font-black text-[#d4af37]">
                {editingId !== null ? '✏️ تعديل بيانات المنتج' : '➕ إضافة منتج جديد للقائمة'}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {editingId !== null ? 'قم بتعديل الحقول أدناه ثم اضغط تحديث.' : 'اختر القسم، أدخل التفاصيل، وستظهر مباشرة في المنيو.'}
              </p>
            </div>
            {editingId !== null && (
              <button 
                type="button" 
                onClick={handleCancelEdit}
                className="text-xs bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white px-3 py-1.5 rounded-xl transition font-bold"
              >
                إالغاء التعديل ✕
              </button>
            )}
          </div>

          <form onSubmit={handleSaveItem} className="space-y-4">
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">القسم الرئيسي</label>
              <select 
                value={newItem.category} 
                onChange={e => setNewItem({...newItem, category: e.target.value})}
                className="w-full bg-[#13151b] border border-[#262c38] rounded-xl p-3 text-xs text-white focus:border-[#c5a059] outline-none transition"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nameAr} ({cat.nameEn})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">اسم المنتج (بالعربية)</label>
                <input 
                  type="text" 
                  placeholder="مثال: شيشة ليمون بالنعناع" 
                  required
                  value={newItem.nameAr} 
                  onChange={e => setNewItem({...newItem, nameAr: e.target.value})}
                  className="w-full bg-[#13151b] border border-[#262c38] rounded-xl p-3 text-xs text-white focus:border-[#c5a059] outline-none transition"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">اسم المنتج (بالإنجليزية)</label>
                <input 
                  type="text" 
                  placeholder="Example: Lemon Mint Shisha" 
                  required
                  value={newItem.nameEn} 
                  onChange={e => setNewItem({...newItem, nameEn: e.target.value})}
                  className="w-full bg-[#13151b] border border-[#262c38] rounded-xl p-3 text-xs text-white focus:border-[#c5a059] outline-none transition"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">السعر (د.ك)</label>
              <input 
                type="number" 
                step="0.001" 
                placeholder="4.500" 
                required
                value={newItem.price || ''} 
                onChange={e => setNewItem({...newItem, price: parseFloat(e.target.value) || 0})}
                className="w-full bg-[#13151b] border border-[#262c38] rounded-xl p-3 text-xs text-white focus:border-[#c5a059] outline-none transition"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">الوصف (بالعربية)</label>
                <textarea 
                  placeholder="وصف مختصر للمنتج..."
                  value={newItem.descAr} 
                  onChange={e => setNewItem({...newItem, descAr: e.target.value})}
                  className="w-full bg-[#13151b] border border-[#262c38] rounded-xl p-3 text-xs text-white focus:border-[#c5a059] outline-none transition h-16 resize-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">الوصف (بالإنجليزية)</label>
                <textarea 
                  placeholder="Short description..."
                  value={newItem.descEn} 
                  onChange={e => setNewItem({...newItem, descEn: e.target.value})}
                  className="w-full bg-[#13151b] border border-[#262c38] rounded-xl p-3 text-xs text-white focus:border-[#c5a059] outline-none transition h-16 resize-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 bg-[#13151b] border border-[#262c38] p-3.5 rounded-xl">
              <input 
                type="checkbox" 
                id="popularCheck"
                checked={newItem.popular}
                onChange={e => setNewItem({...newItem, popular: e.target.checked})}
                className="w-4 h-4 accent-[#c5a059] cursor-pointer"
              />
              <label htmlFor="popularCheck" className="text-xs font-bold text-slate-200 cursor-pointer">
                تمييز هذا المنتج بـ <span className="text-[#d4af37]">"الأكثر طلباً 🔥"</span>
              </label>
            </div>

            <button type="submit" className="w-full bg-[#c5a059] hover:bg-[#b08d48] text-[#13151b] font-black py-3 rounded-xl text-xs transition shadow-lg mt-2">
              {editingId !== null ? 'تحديث المنتج وتعديله ✅' : 'حفظ وإضافة المنتج للمنيو 🚀'}
            </button>
          </form>
        </div>

        {/* قائمة المنتجات مع زر التعديل */}
        <div className="bg-[#1b1f28] p-5 md:p-6 rounded-3xl border border-[#262c38] space-y-4 shadow-xl">
          <h3 className="text-xs font-bold text-slate-300">المنتجات الحالية في القائمة ({menuData.length})</h3>
          
          <div className="space-y-2.5">
            {menuData.map(item => (
              <div key={item.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-[#13151b] p-3.5 rounded-2xl border border-[#262c38]">
                <div>
                  <p className="text-xs font-bold text-white">
                    {item.nameAr} <span className="text-slate-500 font-normal">({item.nameEn})</span>
                  </p>
                  <p className="text-[10px] text-[#d4af37] font-bold mt-0.5">{Number(item.price).toFixed(3)} د.ك</p>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button 
                    onClick={() => handleEditClick(item)}
                    className="bg-[#c5a059]/15 text-[#d4af37] hover:bg-[#c5a059] hover:text-[#13151b] px-3 py-1.5 rounded-xl text-[11px] transition font-bold border border-[#c5a059]/30"
                  >
                    تعديل ✏️
                  </button>
                  <button 
                    onClick={() => togglePopular(item.id)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] transition font-bold border ${
                      item.popular 
                        ? 'bg-[#c5a059]/20 border-[#c5a059] text-[#d4af37]' 
                        : 'bg-[#242b38] border-[#262c38] text-slate-400 hover:text-white'
                    }`}
                  >
                    {item.popular ? '🔥 اكثر طلبا' : 'اكثر طلبا'}
                  </button>
                  <button 
                    onClick={() => handleDeleteItem(item.id)}
                    className="bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white px-3 py-1.5 rounded-xl text-[11px] transition font-bold"
                  >
                    حذف 🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}