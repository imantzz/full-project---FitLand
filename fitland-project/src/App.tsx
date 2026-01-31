import React, { useState } from 'react';
import { Search, ShoppingCart, Heart, ChevronDown, Instagram, Phone, X, Trash2 } from 'lucide-react';

const fallbackImage = "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600";

const allProducts = [
  // محصولات مردانه
  { id: 1, name: "کفش نایک Air Max 2024", category: "کفش", gender: "مردانه", price: 4850000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600", desc: "تکنولوژی ایرمکس نایک برای راحتی بی‌نظیر در پیاده‌روی." },
  { id: 2, name: "تیشرت آدیداس Performance", category: "تیشرت", gender: "مردانه", price: 1250000, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600", desc: "پارچه سبک با قابلیت تنفس بالا." },
  { id: 3, name: "شلوارک تمرینی ریباک", category: "لباس", gender: "مردانه", price: 950000, image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600", desc: "ایده‌آل برای تمرینات پرفشار بدنسازی." },
  { id: 4, name: "استوک فوتبال آدیداس Predator", category: "کفش", gender: "مردانه", price: 5600000, image: "https://images.unsplash.com/photo-1511886929837-354d827aae26?w=600", desc: "کنترل توپ فوق‌العاده روی چمن طبیعی." },
  { id: 5, name: "هودی ورزشی Under Armour", category: "لباس", gender: "مردانه", price: 2100000, image: "https://images.unsplash.com/photo-155681382a-a4883484433e?w=600", desc: "گرمای مطبوع برای دویدن در هوای سرد." },
  { id: 6, name: "کفش بسکتبال جردن", category: "کفش", gender: "مردانه", price: 7200000, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600", desc: "محافظت کامل از مچ پا در حرکات انفجاری." },
  { id: 7, name: "رکابی بدنسازی Stringer", category: "تیشرت", gender: "مردانه", price: 450000, image: "https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?w=600", desc: "برش ویژه برای نمایش عضلات پشت و سرشانه." },
  { id: 8, name: "کتانی کلاسیک New Balance", category: "کفش", gender: "مردانه", price: 5900000, image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600", desc: "ترکیب سنت و مدرنیته برای استفاده روزمره." },
  { id: 9, name: "شلوار ورزشی اسلش پوما", category: "لباس", gender: "مردانه", price: 1350000, image: "https://images.unsplash.com/photo-1483721310020-03333e577078?w=600", desc: "راحتی بی‌نظیر با پارچه دورس باکیفیت." },
  { id: 10, name: "کاپشن بادگیر North Face", category: "لباس", gender: "مردانه", price: 4200000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600", desc: "ضد آب و ضد باد برای کوهنوردی سبک." },
  // ... سایر محصولات در دیتابیس باقی مانده‌اند
  { id: 11, name: "لگ کمرگنی زنانه", category: "لباس", gender: "زنانه", price: 980000, image: "https://images.unsplash.com/photo-1506629082925-52413b603d0c?w=600", desc: "فرم‌دهی عالی به بدن در حین تمرین." },
  { id: 21, name: "ساعت هوشمند Garmin", category: "ساعت", gender: "تجهیزات", price: 18500000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600", desc: "دقیق‌ترین سنسورهای پایش ضربان قلب و GPS." },
];

function App() {
  const [cart, setCart] = useState<any[]>([]); // سبد خرید به صورت آرایه
  const [isCartOpen, setIsCartOpen] = useState(false); // مدیریت باز بودن پنجره سبد خرید
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const filteredProducts = allProducts.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (product: any) => {
    setCart([...cart, { ...product, cartId: Math.random() }]); // اضافه کردن محصول با یک شناسه یکتا برای حذف
    setSelectedProduct(null); // بستن پنجره جزئیات بعد از خرید
  };

  const removeFromCart = (cartId: number) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  const menuItems = { "مردانه": ["لباس تمرین", "تیشرت", "کفش"], "زنانه": ["لگ", "نیم‌تنه", "کتانی"], "تجهیزات": ["ساعت", "کوله", "وزنه"] };

  return (
    <div className="min-h-screen bg-white font-sans text-right" dir="rtl">
      <div className="bg-[#002147] text-white text-center py-2 text-xs font-medium italic">ارسال رایگان برای خریدهای بالای ۲ میلیون تومان!</div>

      <header className="border-b sticky top-0 bg-white z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <h1 className="text-4xl font-black text-[#FF5F1F]">FitLand</h1>
            <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-700">
              {Object.keys(menuItems).map((menu) => (
                <div key={menu} className="relative py-4 group cursor-pointer" onMouseEnter={() => setHoveredMenu(menu)} onMouseLeave={() => setHoveredMenu(null)}>
                  <span className="group-hover:text-[#FF5F1F] flex items-center gap-1">{menu} <ChevronDown size={14}/></span>
                  {hoveredMenu === menu && (
                    <div className="absolute top-full right-0 w-48 bg-white shadow-2xl rounded-2xl p-4 border flex flex-col gap-2 animate-in fade-in slide-in-from-top-2">
                      {menuItems[menu as keyof typeof menuItems].map(item => (
                        <a key={item} href="#" className="p-2 hover:bg-orange-50 rounded-lg hover:text-[#FF5F1F]">{item}</a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <input type="text" placeholder="جستجو..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="bg-gray-100 rounded-full py-2 pr-10 pl-4 w-64 text-sm outline-none focus:ring-1 focus:ring-orange-400" />
              <Search className="absolute right-3 top-2 text-gray-400" size={18} />
            </div>
            {/* دکمه سبد خرید که پنجره را باز می‌کند */}
            <button onClick={() => setIsCartOpen(true)} className="bg-[#FF5F1F] text-white p-3 rounded-2xl relative shadow-lg hover:scale-105 transition-transform">
              <ShoppingCart size={22} />
              <span className="absolute -top-1 -left-1 bg-[#002147] text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">{cart.length}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {!searchQuery && (
          <div className="relative bg-[#F3F4F6] rounded-[60px] p-12 flex flex-col md:flex-row items-center mb-20 overflow-hidden border border-white shadow-sm">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#FF5F1F] opacity-10 blur-[100px] rounded-full"></div>
            <div className="md:w-1/2 z-10">
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-2xl mb-6 shadow-sm"><span className="w-2 h-2 bg-[#FF5F1F] rounded-full animate-pulse"></span><span className="text-[#002147] text-xs font-bold tracking-wider uppercase">Collection 2025</span></div>
              <h2 className="text-6xl lg:text-8xl font-black text-[#002147] mb-8 leading-[1.1]">دنیای <span className="text-[#FF5F1F]">ورزش</span> <br/> در دستان تو</h2>
              <button className="bg-[#002147] text-white px-10 py-5 rounded-[20px] font-black text-lg hover:bg-[#FF5F1F] transition-all transform hover:-translate-y-1">شروع خرید</button>
            </div>
            <div className="md:w-1/2 mt-12 md:mt-0 relative group">
              <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1000" className="rounded-[50px] shadow-2xl h-[500px] w-full object-cover" alt="Banner" />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-[30px] shadow-2xl z-20 hidden lg:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-[#FF5F1F]"><Heart size={24} fill="currentColor" /></div>
                  <div><p className="text-[#002147] font-black text-sm text-right">+۱۰۰۰ رضایت</p><p className="text-gray-400 text-xs">مشتریان وفادار</p></div>
                </div>
              </div>
            </div>
          </div>
        )}

        <section>
          <h3 className="text-3xl font-black text-[#002147] mb-10 border-r-4 border-[#FF5F1F] pr-4">محصولات فیت‌لند</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {filteredProducts.map((p) => (
              <div key={p.id} onClick={() => setSelectedProduct(p)} className="group cursor-pointer bg-gray-50 rounded-[40px] p-5 hover:bg-white hover:shadow-2xl transition-all border border-transparent hover:border-gray-100 flex flex-col">
                <div className="h-64 rounded-[30px] overflow-hidden mb-6 bg-white">
                  <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={p.name} onError={(e) => { (e.target as HTMLImageElement).src = fallbackImage; }} />
                </div>
                <h4 className="font-bold text-[#002147] text-lg mb-4 group-hover:text-[#FF5F1F] h-12 line-clamp-2">{p.name}</h4>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[#002147] font-black text-xl">{p.price.toLocaleString()} <small className="text-[10px]">تومان</small></span>
                  <div className="w-12 h-12 bg-[#002147] text-white rounded-2xl flex items-center justify-center group-hover:bg-[#FF5F1F] transition-all"><ShoppingCart size={20} /></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* --- پنجره سبد خرید (Cart Drawer/Modal) --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end transition-all">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl p-8 flex flex-col animate-in slide-in-from-left duration-300">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-[#002147]">سبد خرید شما</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 bg-gray-100 rounded-full hover:bg-red-50 text-gray-500"><X size={20}/></button>
            </div>

            <div className="flex-grow overflow-y-auto space-y-6 pr-2">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-gray-400">سبد خرید شما خالی است.</div>
              ) : (
                cart.map((item) => (
                  <div key={item.cartId} className="flex gap-4 items-center bg-gray-50 p-4 rounded-3xl border border-gray-100">
                    <img src={item.image} className="w-20 h-20 rounded-2xl object-cover" alt={item.name} />
                    <div className="flex-grow">
                      <h4 className="font-bold text-[#002147] text-sm mb-1">{item.name}</h4>
                      <p className="text-[#FF5F1F] font-black text-sm">{item.price.toLocaleString()} تومان</p>
                    </div>
                    <button onClick={() => removeFromCart(item.cartId)} className="text-gray-300 hover:text-red-500 transition-colors"><Trash2 size={18}/></button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="mt-8 border-t pt-8">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-500 font-bold">مجموع کل:</span>
                  <span className="text-2xl font-black text-[#002147]">{totalPrice.toLocaleString()} تومان</span>
                </div>
                <button className="w-full bg-[#002147] text-white py-5 rounded-2xl font-black text-lg hover:bg-[#FF5F1F] transition-all">تکمیل فرآیند خرید</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* پنجره جزئیات محصول (Modal) */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#002147]/70 backdrop-blur-md" onClick={() => setSelectedProduct(null)}></div>
          <div className="bg-white w-full max-w-4xl rounded-[40px] overflow-hidden relative z-10 flex flex-col md:flex-row shadow-2xl animate-in zoom-in duration-300">
            <button onClick={() => setSelectedProduct(null)} className="absolute top-6 left-6 p-2 bg-gray-100 rounded-full hover:bg-red-50 hover:text-red-500 transition-all z-20"><X size={24} /></button>
            <div className="md:w-1/2 h-[300px] md:h-auto overflow-hidden"><img src={selectedProduct.image} className="w-full h-full object-cover" alt={selectedProduct.name} /></div>
            <div className="md:w-1/2 p-10 flex flex-col justify-center">
              <h2 className="text-3xl font-black text-[#002147] mb-6">{selectedProduct.name}</h2>
              <p className="text-gray-500 leading-8 mb-8 text-justify">{selectedProduct.desc}</p>
              <div className="bg-gray-50 p-6 rounded-3xl mb-8 flex justify-between items-center">
                <span className="text-gray-400 font-bold">قیمت:</span>
                <span className="text-3xl font-black text-[#002147]">{selectedProduct.price.toLocaleString()} تومان</span>
              </div>
              <button onClick={() => addToCart(selectedProduct)} className="w-full bg-[#FF5F1F] text-white py-5 rounded-2xl font-black text-lg shadow-lg flex items-center justify-center gap-3">
                <ShoppingCart size={24} /> افزودن به سبد خرید
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#002147] text-white py-16 mt-20 rounded-t-[50px]">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div><h4 className="text-3xl font-black text-[#FF5F1F] mb-6">FitLand</h4><p className="text-gray-400">فروشگاه تخصصی لوازم ورزشی با ارسال سریع.</p></div>
          <div className="flex flex-col gap-4 text-gray-400">
             <h5 className="font-bold text-[#FF5F1F]">تماس با ما</h5>
             <div className="flex items-center gap-2"><Phone size={18}/> ۰۲۱-۹۱۰۰۴۰۵۰</div>
             <div className="flex items-center gap-2"><Instagram size={18}/> Fitland_Shop</div>
          </div>
          <div className="bg-white/5 p-6 rounded-3xl">
             <h5 className="font-bold mb-4">خبرنامه</h5>
             <div className="flex gap-2">
                <input type="text" className="bg-white/10 rounded-xl p-3 w-full outline-none text-white" placeholder="ایمیل شما" />
                <button className="bg-[#FF5F1F] px-4 rounded-xl font-bold">تایید</button>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;