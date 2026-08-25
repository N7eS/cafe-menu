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
  image?: string;
  popular?: boolean;
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  
  const [categories] = useState([
    { id: 'shisha', nameAr: '💨 الشيشة', nameEn: '💨 Shisha' },
    { id: 'hot', nameAr: '☕ مشروبات ساخنة', nameEn: '☕ Hot Drinks' },
    { id: 'cold', nameAr: '🥤 مشروبات باردة', nameEn: '🥤 Cold Drinks' },
    { id: 'desserts', nameAr: '🍰 حلى ومأكولات', nameEn: '🍰 Desserts' },
  ]);

  const [menuData, setMenuData] = useState<MenuItem[]>([
    { 
      id: 1, 
      nameAr: 'شيشة تفاحتين فاخرة', 
      nameEn: 'Luxury Double Apple Shisha', 
      category: 'shisha', 
      price: 4.500, 
      descAr: 'معسل فاخر مع رأس نظيف', 
      descEn: 'Premium flavored shisha',
      popular: true 
    }
  ]);

  const [newItem, setNewItem] = useState({
    nameAr: '',
    nameEn: '',
    category: 'shisha',
    price: 0,
    descAr: '',
    descEn: '',
    image: '',
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('كلمة المرور غير صحيحة');
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setNewItem({ ...newItem, image: imageUrl });
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.nameAr || !newItem.price) {
      alert('يرجى إدخال اسم المنتج والسعر على الأقل');
      return;
    }

    const item: MenuItem = {
      id: Date.now(),
      ...newItem,
    };

    setMenuData([item, ...menuData]);
    setNewItem({
      nameAr: '',
      nameEn: '',
      category: categories[0]?.id || 'shisha',
      price: 0,
      descAr: '',
      descEn: '',
      image: '',
    });
    alert('تمت إضافة المنتج بنجاح للقائمة! 🚀');
  };

  const handleDeleteItem = (id: number) => {
    if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
      setMenuData(menuData.filter(item => item.id !== id));
    }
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
      <div className="max-w-4xl mx-auto space-y-8">
        
        <div className="flex justify-between items-center border-b border-[#262c38] pb-4">
          <h1 className="text-xl font-black text-[#d4af37]">⚙️ لوحة إدارة المنتجات الاحترافية</h1>
          <a href="/" target="_blank" className="bg-[#242b38] hover:bg-[#2e3748] text-slate-300 hover:text-white px-4 py-2 rounded-xl text-xs font-bold transition">
            عرض المنيو للزوار 🌐
          </a>
        </div>

        <div className="bg-[#1b1f28] p-6 md:p-8 rounded-3xl border border-[#262c38] space-y-6 shadow-2xl">
          <div>
            <h2 className="text-base font-black text-[#d4af37]">إضافة منتج جديد للقائمة</h2>
            <p className="text-xs text-slate-400 mt-1">اختر القسم مباشرة من القائمة، وأدخل التفاصيل وارفع الصورة من جهازك.</p>
          </div>

          <form onSubmit={handleAddItem} className="space-y-4">
            
            <div className="space-y-1.5">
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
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
              <div className="space-y-1.5">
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

            <div className="space-y-1.5">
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">الوصف (بالعربية)</label>
                <textarea 
                  placeholder="وصف مختصر للمنتج..."
                  value={newItem.descAr} 
                  onChange={e => setNewItem({...newItem, descAr: e.target.value})}
                  className="w-full bg-[#13151b] border border-[#262c38] rounded-xl p-3 text-xs text-white focus:border-[#c5a059] outline-none transition h-20 resize-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">الوصف (بالإنجليزية)</label>
                <textarea 
                  placeholder="Short description..."
                  value={newItem.descEn} 
                  onChange={e => setNewItem({...newItem, descEn: e.target.value})}
                  className="w-full bg-[#13151b] border border-[#262c38] rounded-xl p-3 text-xs text-white focus:border-[#c5a059] outline-none transition h-20 resize-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">صورة المنتج (من جهازك)</label>
              <div className="flex items-center gap-4">
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full bg-[#13151b] border border-[#262c38] rounded-xl p-2.5 text-xs text-slate-400 file:ml-4 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#c5a059] file:text-[#13151b] hover:file:bg-[#b08d48] cursor-pointer"
                />
                {newItem.image && (
                  <div className="w-12 h-12 rounded-xl border border-[#262c38] overflow-hidden shrink-0">
                    <img src={newItem.image} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            </div>

            <button type="submit" className="w-full bg-[#c5a059] hover:bg-[#b08d48] text-[#13151b] font-black py-3.5 rounded-xl text-xs transition shadow-lg mt-4">
              حفظ وإضافة المنتج للمنيو 🚀
            </button>
          </form>
        </div>

        <div className="bg-[#1b1f28] p-6 md:p-8 rounded-3xl border border-[#262c38] space-y-4 shadow-2xl">
          <h3 className="text-sm font-bold text-slate-200">المنتجات الحالية في القائمة ({menuData.length})</h3>
          
          <div className="space-y-3">
            {menuData.map(item => (
              <div key={item.id} className="flex justify-between items-center bg-[#13151b] p-4 rounded-2xl border border-[#262c38]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#242b38] rounded-xl flex items-center justify-center overflow-hidden border border-[#262c38]">
                    {item.image ? (
                      <img src={item.image} alt={item.nameAr} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[10px] text-slate-500">صورة</span>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">
                      {item.nameAr} <span className="text-slate-500 font-normal">({item.nameEn})</span>
                    </p>
                    <p className="text-[10px] text-[#d4af37] font-bold mt-0.5">{item.price.toFixed(3)} د.ك</p>
                  </div>
                </div>

                <button 
                  onClick={() => handleDeleteItem(item.id)}
                  className="bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white px-3 py-1.5 rounded-xl text-xs transition font-bold"
                >
                  حذف 🗑️
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}