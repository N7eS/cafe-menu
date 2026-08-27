// data/menuData.ts

export interface MenuItem {
  id: number;
  nameAr: string;
  nameEn: string;
  category: string;
  price: number;
  descAr: string;
  descEn: string;
  popular?: boolean;
}

export const initialMenuData: MenuItem[] = [
  // --- العصائر ---
  { id: 1, nameAr: 'ليمون', nameEn: 'Lemon', category: 'juices', price: 1.250, descAr: 'عصير ليمون طازج ومنعش', descEn: 'Fresh refreshing lemon juice' },
  { id: 2, nameAr: 'ليمون نعناع', nameEn: 'Lemon Mint', category: 'juices', price: 1.250, descAr: 'ليمون طازج مع أوراق النعناع', descEn: 'Fresh lemon with mint leaves' },
  { id: 3, nameAr: 'برتقال', nameEn: 'Orange', category: 'juices', price: 1.250, descAr: 'عصير برتقال طبيعي 100%', descEn: '100% natural orange juice' },
  { id: 4, nameAr: 'بطيخ (الجح)', nameEn: 'Watermelon', category: 'juices', price: 1.250, descAr: 'عصير بطيخ طازج', descEn: 'Fresh watermelon juice' },
  { id: 5, nameAr: 'شمام', nameEn: 'Cantaloupe', category: 'juices', price: 1.250, descAr: 'عصير شمام حلو ولذيذ', descEn: 'Sweet and delicious cantaloupe juice' },
  { id: 6, nameAr: 'الوز', nameEn: 'Almond', category: 'juices', price: 1.250, descAr: 'عصير اللوز المميز', descEn: 'Special almond juice' },
  { id: 7, nameAr: 'جزر', nameEn: 'Carrot', category: 'juices', price: 1.250, descAr: 'عصير جزر غني بالفيتامينات', descEn: 'Vitamin-rich carrot juice' },
  { id: 8, nameAr: 'تفاح', nameEn: 'Apple', category: 'juices', price: 1.250, descAr: 'عصير تفاح طازج', descEn: 'Fresh apple juice' },
  { id: 9, nameAr: 'كيوي', nameEn: 'Kiwi', category: 'juices', price: 1.250, descAr: 'عصير كيوي منعش', descEn: 'Refreshing kiwi juice' },
  { id: 10, nameAr: 'كركديه', nameEn: 'Hibiscus', category: 'juices', price: 1.250, descAr: 'كركديه طبيعي بارد', descEn: 'Natural cold hibiscus' },
  { id: 11, nameAr: 'فراولة', nameEn: 'Strawberry', category: 'juices', price: 1.250, descAr: 'عصير فراولة طازج', descEn: 'Fresh strawberry juice', popular: true },
  { id: 12, nameAr: 'مانجو', nameEn: 'Mango', category: 'juices', price: 1.250, descAr: 'عصير مانجو غني وكثيف', descEn: 'Rich and thick mango juice', popular: true },
  { id: 13, nameAr: 'بيرذان', nameEn: 'Pomegranate / Mix', category: 'juices', price: 1.250, descAr: 'عصير طازج ومميز', descEn: 'Fresh special juice' },
  { id: 14, nameAr: 'فيمتو', nameEn: 'Vimto', category: 'juices', price: 1.250, descAr: 'شراب فيمتو المثلج', descEn: 'Iced Vimto drink' },
  { id: 15, nameAr: 'اناناس', nameEn: 'Pineapple', category: 'juices', price: 1.500, descAr: 'عصير أناناس طازج', descEn: 'Fresh pineapple juice' },
  { id: 16, nameAr: 'أفوكادو', nameEn: 'Avocado', category: 'juices', price: 1.500, descAr: 'عصير أفوكادو غني بالقشطة', descEn: 'Rich avocado juice with cream', popular: true },
  { id: 17, nameAr: 'رمان', nameEn: 'Pomegranate', category: 'juices', price: 1.500, descAr: 'عصير رمان طبيعي طازج', descEn: 'Fresh natural pomegranate juice' },

  // --- المشروبات الساخنة ---
  { id: 18, nameAr: 'شاي / شاي أخضر', nameEn: 'Tea / Green Tea', category: 'hot', price: 0.500, descAr: 'شاي أحمر أو أخضر', descEn: 'Red or green tea' },
  { id: 19, nameAr: 'شاي مع حليب', nameEn: 'Tea with Milk', category: 'hot', price: 0.650, descAr: 'شاي بالحليب الساخن', descEn: 'Tea with hot milk' },
  { id: 20, nameAr: 'كرك', nameEn: 'Karak Tea', category: 'hot', price: 0.650, descAr: 'شاي كرك بخلطتنا السرية', descEn: 'Karak tea with special blend', popular: true },
  { id: 21, nameAr: 'حليب حار', nameEn: 'Hot Milk', category: 'hot', price: 0.650, descAr: 'حليب ساخن نقي', descEn: 'Pure hot milk' },
  { id: 22, nameAr: 'خلطة اعشاب', nameEn: 'Herbal Mix', category: 'hot', price: 0.650, descAr: 'تشكيلة أعشاب صحية', descEn: 'Healthy herbal blend' },
  { id: 23, nameAr: 'لومي / نعناع / مرميه', nameEn: 'Lomi / Mint / Sage', category: 'hot', price: 0.650, descAr: 'مشروبات دافئة تقليدية', descEn: 'Traditional warm drinks' },
  { id: 24, nameAr: 'حلبة', nameEn: 'Fenugreek', category: 'hot', price: 0.650, descAr: 'حلبة دافئة', descEn: 'Warm fenugreek' },
  { id: 25, nameAr: 'دارسين', nameEn: 'Cinnamon', category: 'hot', price: 0.650, descAr: 'شراب القرفة الدافئ', descEn: 'Warm cinnamon drink' },
  { id: 26, nameAr: 'زنجبيل', nameEn: 'Ginger', category: 'hot', price: 0.650, descAr: 'زنجبيل دافئ ومنعش', descEn: 'Warm and refreshing ginger' },
  { id: 27, nameAr: 'ليمون', nameEn: 'Hot Lemon', category: 'hot', price: 0.650, descAr: 'ليمون دافئ', descEn: 'Warm lemon' },
  { id: 28, nameAr: 'نعناع', nameEn: 'Hot Mint', category: 'hot', price: 0.650, descAr: 'مشروب النعناع الدافئ', descEn: 'Warm mint drink' },
  { id: 29, nameAr: 'كركديه', nameEn: 'Hot Hibiscus', category: 'hot', price: 0.650, descAr: 'كركديه ساخن', descEn: 'Hot hibiscus' },
  { id: 30, nameAr: 'شاي ملكي', nameEn: 'Royal Tea', category: 'hot', price: 0.750, descAr: 'شاي ملكي خاص', descEn: 'Special royal tea' },
  { id: 31, nameAr: 'سحلب', nameEn: 'Sahlab', category: 'hot', price: 1.500, descAr: 'سحلب ساخن مع المكسرات', descEn: 'Hot sahlab with nuts', popular: true },
  { id: 32, nameAr: 'شاي مغربي', nameEn: 'Moroccan Tea', category: 'hot', price: 1.500, descAr: 'شاي مغربي بالنعناع الأصلي', descEn: 'Moroccan mint tea' },
  { id: 33, nameAr: 'غوري الشاي', nameEn: 'Tea Pot', category: 'hot', price: 1.500, descAr: 'غوري شاي يكفي لعدة أشخاص', descEn: 'Pot of tea for sharing' },
  { id: 34, nameAr: 'اسبريسو', nameEn: 'Espresso', category: 'hot', price: 1.000, descAr: 'اسبريسو مركز', descEn: 'Concentrated espresso' },
  { id: 35, nameAr: 'اسبريسو دبل', nameEn: 'Double Espresso', category: 'hot', price: 1.250, descAr: 'شوت مزدوج من الاسبريسو', descEn: 'Double shot espresso' },
  { id: 36, nameAr: 'كابتشينو', nameEn: 'Cappuccino', category: 'hot', price: 1.000, descAr: 'اسبريسو مع حليب ورغوة غنية', descEn: 'Espresso with rich foamed milk' },
  { id: 37, nameAr: 'امريكانو مع الحليب', nameEn: 'Americano with Milk', category: 'hot', price: 1.250, descAr: 'قهوة امريكية خفيفة بالحليب', descEn: 'Light American coffee with milk' },
  { id: 38, nameAr: 'امريكانو', nameEn: 'Americano', category: 'hot', price: 1.000, descAr: 'قهوة امريكية سوداء', descEn: 'Black American coffee' },
  { id: 39, nameAr: 'الشوكولاتة الساخنة', nameEn: 'Hot Chocolate', category: 'hot', price: 1.000, descAr: 'شوكولاتة ساخنة غنية ولذيذة', descEn: 'Rich hot chocolate' },
  { id: 40, nameAr: 'القهوة التركية', nameEn: 'Turkish Coffee', category: 'hot', price: 1.000, descAr: 'قهوة تركية أصلية بالوجه', descEn: 'Authentic Turkish coffee' },
  { id: 41, nameAr: 'القهوة التركية دبل', nameEn: 'Double Turkish Coffee', category: 'hot', price: 1.500, descAr: 'قهوة تركية دبل', descEn: 'Double Turkish coffee' },
  { id: 42, nameAr: 'القهوة الفرنسية', nameEn: 'French Coffee', category: 'hot', price: 1.000, descAr: 'قهوة فرنسية ناعمة بالحليب', descEn: 'Smooth French coffee with milk' },
  { id: 43, nameAr: 'القهوة الفرنسية دبل', nameEn: 'Double French Coffee', category: 'hot', price: 1.500, descAr: 'قهوة فرنسية دبل', descEn: 'Double French coffee' },
  { id: 44, nameAr: 'نسكافية', nameEn: 'Nescafe', category: 'hot', price: 1.000, descAr: 'نسكافية تقليدي', descEn: 'Traditional Nescafe' },
  { id: 45, nameAr: 'نسكافية مع الحليب', nameEn: 'Nescafe with Milk', category: 'hot', price: 1.250, descAr: 'نسكافية بالحليب الساخن', descEn: 'Nescafe with hot milk' },
  { id: 46, nameAr: 'قهوة عربية', nameEn: 'Arabic Coffee', category: 'hot', price: 1.500, descAr: 'دلة قهوة عربية بالهيل والزعفران', descEn: 'Arabic coffee pot with cardamom', popular: true },

  // --- الكوكتيل ---
  { id: 47, nameAr: 'امبراطور', nameEn: 'Emperor', category: 'cocktail', price: 1.500, descAr: 'مانجو، ايس كريم فانيلا، صوص الكاكاو', descEn: 'Mango, vanilla ice cream, cocoa sauce', popular: true },
  { id: 48, nameAr: 'عوار قلب', nameEn: 'Awar Qalb', category: 'cocktail', price: 1.500, descAr: 'فراوله، ايس كريم فانيلا', descEn: 'Strawberry, vanilla ice cream', popular: true },
  { id: 49, nameAr: 'ديغول', nameEn: 'De Gaulle Special', category: 'cocktail', price: 1.500, descAr: 'أفوكادو، فراولة، المانجو مع ايس كريم الفراولة', descEn: 'Avocado, strawberry, mango with ice cream', popular: true },
  { id: 50, nameAr: 'مناعة', nameEn: 'Immunity', category: 'cocktail', price: 1.750, descAr: 'تفاح، شمندر، برتقال', descEn: 'Apple, beetroot, orange' },
  { id: 51, nameAr: 'الطاقة', nameEn: 'Energy', category: 'cocktail', price: 1.750, descAr: 'الكاكاو، عسل، تمر، مكسرات، موز', descEn: 'Cocoa, honey, dates, nuts, banana' },
  { id: 52, nameAr: 'ملك شيك اوريو', nameEn: 'Oreo Milkshake', category: 'cocktail', price: 1.750, descAr: 'ميلك شيك بنكهة بسكويت الأوريو', descEn: 'Oreo flavored milkshake' },
  { id: 53, nameAr: 'ملك شيك سنيكرز', nameEn: 'Snickers Milkshake', category: 'cocktail', price: 1.750, descAr: 'ميلك شيك بنكهة الشوكولاتة والكراميل', descEn: 'Snickers flavored milkshake' },
  { id: 54, nameAr: 'ملك شيك فانيلا', nameEn: 'Vanilla Milkshake', category: 'cocktail', price: 1.750, descAr: 'ميلك شيك فانيلا كريمي', descEn: 'Creamy vanilla milkshake' },

  // --- الحلويات ---
  { id: 55, nameAr: 'مهلبية', nameEn: 'Muhallebi', category: 'desserts', price: 0.750, descAr: 'مهلبية شرقية تقليدية', descEn: 'Traditional oriental muhallebi' },
  { id: 56, nameAr: 'كريم كراميل', nameEn: 'Crème Caramel', category: 'desserts', price: 0.750, descAr: 'كريم كراميل ناعم وبارد', descEn: 'Smooth and cold crème caramel' },
  { id: 57, nameAr: 'كيكة دي غول', nameEn: 'De Gaulle Cake', category: 'desserts', price: 1.000, descAr: 'طبقات من البسكويت وكريمة ديغول المميزة', descEn: 'Layers of biscuit and special cream', popular: true },
  { id: 58, nameAr: 'كيكة براوني', nameEn: 'Brownie Cake', category: 'desserts', price: 1.250, descAr: 'كيكة البراوني مع الايسكريم الكراميل', descEn: 'Brownie cake with caramel ice cream' },
  { id: 59, nameAr: 'سلطة فواكه اكزوتك', nameEn: 'Exotic Fruit Salad', category: 'desserts', price: 1.500, descAr: 'قطع من الفواكه، شراب ماء الورد، أوراق النعناع وايس كريم الفانيلا', descEn: 'Fruit pieces, rose water, mint, ice cream' },
  { id: 60, nameAr: 'طبق فواكه', nameEn: 'Fruit Platter', category: 'desserts', price: 2.000, descAr: 'تشكيلة من الفواكه الموسمية المقطعه', descEn: 'Assorted sliced seasonal fruits' },
  { id: 61, nameAr: 'بوب كورن', nameEn: 'Popcorn', category: 'desserts', price: 1.000, descAr: 'بوب كورن طازج ومقرمش', descEn: 'Fresh crispy popcorn' },

  // --- المشروبات (المياه والغازية) ---
  { id: 62, nameAr: 'ماء', nameEn: 'Water', category: 'beverages', price: 0.250, descAr: 'ماء معدني نقي', descEn: 'Pure mineral water' },
  { id: 63, nameAr: 'مشروبات غازيه', nameEn: 'Soft Drinks', category: 'beverages', price: 0.350, descAr: 'مشروبات غازية متنوعة', descEn: 'Assorted soft drinks' },
  { id: 64, nameAr: 'بيريه', nameEn: 'Perrier', category: 'beverages', price: 1.000, descAr: 'ماء فوار بيريه', descEn: 'Perrier sparkling water' },
  { id: 65, nameAr: 'بربيكان', nameEn: 'Barbican', category: 'beverages', price: 1.000, descAr: 'شراب الشعير الفاخر', descEn: 'Premium malt beverage' },
  { id: 66, nameAr: 'الروضتين ماء غازي', nameEn: 'Rawdatain Sparkling Water', category: 'beverages', price: 1.000, descAr: 'ماء غازي محلي', descEn: 'Local sparkling water' },
  { id: 67, nameAr: 'سوبر', nameEn: 'Super Drink', category: 'beverages', price: 0.500, descAr: 'مشروب منعش', descEn: 'Refreshing drink' },

  // --- الشيشة العادية ---
  { id: 68, nameAr: 'تفاحتين', nameEn: 'Double Apple Shisha', category: 'shisha', price: 1.500, descAr: 'معسل تفاحتين فاخر', descEn: 'Classic double apple shisha', popular: true },
  { id: 69, nameAr: 'نعناع', nameEn: 'Mint Shisha', category: 'shisha', price: 1.500, descAr: 'شيشة نكهة النعناع المنعش', descEn: 'Refreshing mint shisha' },
  { id: 70, nameAr: 'برتقال', nameEn: 'Orange Shisha', category: 'shisha', price: 1.500, descAr: 'شيشة نكهة البرتقال', descEn: 'Orange flavored shisha' },
  { id: 71, nameAr: 'خمس نجوم', nameEn: 'Five Stars Shisha', category: 'shisha', price: 1.500, descAr: 'خلطة خمس نجوم الخاصة', descEn: 'Special five stars blend' },
  { id: 72, nameAr: 'شمام', nameEn: 'Cantaloupe Shisha', category: 'shisha', price: 1.500, descAr: 'شيشة نكهة الشمام', descEn: 'Cantaloupe flavored shisha' },
  { id: 73, nameAr: 'عنب', nameEn: 'Grape Shisha', category: 'shisha', price: 1.500, descAr: 'شيشة نكهة العنب', descEn: 'Grape flavored shisha' },
  { id: 74, nameAr: 'عنب فاخر', nameEn: 'Luxury Grape Shisha', category: 'shisha', price: 2.000, descAr: 'عنب فاخر خاص', descEn: 'Special luxury grape shisha' },
  { id: 75, nameAr: 'كُرز', nameEn: 'Cherry Shisha', category: 'shisha', price: 1.500, descAr: 'شيشة نكهة الكرز', descEn: 'Cherry flavored shisha' },
  { id: 76, nameAr: 'فراولة', nameEn: 'Strawberry Shisha', category: 'shisha', price: 1.500, descAr: 'شيشة نكهة الفراولة', descEn: 'Strawberry flavored shisha' },
  { id: 77, nameAr: 'اسكندراني', nameEn: 'Alexandrian Shisha', category: 'shisha', price: 1.500, descAr: 'معسل اسكندراني مميز', descEn: 'Special Alexandrian shisha' },
  { id: 78, nameAr: 'كابتشينو', nameEn: 'Cappuccino Shisha', category: 'shisha', price: 1.500, descAr: 'شيشة نكهة الكابتشينو', descEn: 'Cappuccino flavored shisha' },
  { id: 79, nameAr: 'مانجو', nameEn: 'Mango Shisha', category: 'shisha', price: 1.500, descAr: 'شيشة نكهة المانجو', descEn: 'Mango flavored shisha' },
  { id: 80, nameAr: 'توت', nameEn: 'Berry Shisha', category: 'shisha', price: 1.500, descAr: 'شيشة نكهة التوت', descEn: 'Berry flavored shisha', popular: true },
  { id: 81, nameAr: 'تبديل راس', nameEn: 'Head Change', category: 'shisha', price: 1.000, descAr: 'خدمة تبديل رأس الشيشة', descEn: 'Shisha head change service' },
  { id: 82, nameAr: 'زغلول / سلوم', nameEn: 'Zaghloul / Salloum', category: 'shisha', price: 1.500, descAr: 'معسل زغلول أو سلوم أصلي', descEn: 'Original Zaghloul or Salloum tobacco' },
  { id: 83, nameAr: 'تبديل راس زغلول', nameEn: 'Zaghloul Head Change', category: 'shisha', price: 0.750, descAr: 'تبديل رأس زغلول/سلوم', descEn: 'Zaghloul head change' },
  { id: 84, nameAr: 'راس اماراتي / تركي', nameEn: 'Emirati / Turkish Head', category: 'shisha', price: 2.000, descAr: 'رأس شيشة فاخر', descEn: 'Special Emirati or Turkish head' },
  { id: 85, nameAr: 'خلطة نوعين معسل', nameEn: 'Mix Two Flavors', category: 'shisha', price: 1.500, descAr: 'خلطة مخصصة من نكهتين معسل', descEn: 'Custom mix of two flavors' },
  { id: 86, nameAr: 'اضافة ليمون وثَلج', nameEn: 'Add Lemon & Ice', category: 'shisha', price: 0.250, descAr: 'إضافة ليمون وثلج لرأس الشيشة', descEn: 'Add lemon and ice to shisha' },
  { id: 87, nameAr: 'هوز طبي', nameEn: 'Medical Hose', category: 'shisha', price: 0.250, descAr: 'هوز شيشة صحي للاستخدام الفردي', descEn: 'Disposable medical shisha hose' }
];