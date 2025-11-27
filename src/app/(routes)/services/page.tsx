export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-600 via-purple-600 to-pink-600 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            خدمات ویژه فروشگاه عالیه اسدیان
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-4xl mx-auto animate-fade-in-delay">
            ما فقط نمی‌فروشیم، تجربه‌ای لوکس و بی‌نظیر از خرید زیبایی برای شما خلق می‌کنیم
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
      </section>

      <section className="py-24 bg-gray-50 -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-10">
            <div className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 overflow-hidden">
              <div className="bg-gradient-to-br from-pink-500 to-purple-600 p-8 text-white text-center">
                <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-5xl">✨</span>
                </div>
                <h3 className="text-2xl font-bold">مشاوره رایگان زیبایی</h3>
              </div>
              <div className="p-8 space-y-4">
                <p className="text-gray-600 leading-7">
                  چت آنلاین با آرایشگرهای حرفه‌ای و متخصص پوست — بهترین محصول مناسب نوع پوست و چهره شما رو پیشنهاد می‌دیم!
                </p>
                <ul className="space-y-3 text-sm text-gray-500">
                  <li className="flex items-center gap-3"><span className="text-green-500 text-xl">✓</span> مشاوره ۲۴ ساعته</li>
                  <li className="flex items-center gap-3"><span className="text-green-500 text-xl">✓</span> انتخاب رنگ مناسب</li>
                  <li className="flex items-center gap-3"><span className="text-green-500 text-xl">✓</span> روتین شخصی‌سازی شده</li>
                </ul>
                <button className="w-full mt-6 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 rounded-2xl font-bold hover:scale-105 transition transform">
                  شروع چت با مشاور
                </button>
              </div>
            </div>

            <div className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 overflow-hidden">
              <div className="bg-gradient-to-br from-rose-500 to-pink-600 p-8 text-white text-center">
                <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-5xl">🎁</span>
                </div>
                <h3 className="text-2xl font-bold">بسته‌بندی کادویی لوکس</h3>
              </div>
              <div className="p-8 space-y-4">
                <p className="text-gray-600 leading-7">
                  سفارش شما رو با جعبه شیک، روبان ساتن، کارت تبریک دست‌نویس و عطر مخصوص بسته‌بندی می‌کنیم — آماده هدیه دادن!
                </p>
                <div className="bg-gray-100 rounded-2xl p-6 text-center my-4">
                  <p className="text-3xl font-bold text-primary-600">رایگان!</p>
                  <p className="text-sm text-gray-500">برای همه سفارش‌ها</p>
                </div>
                <button className="w-full mt-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white py-4 rounded-2xl font-bold hover:scale-105 transition transform">
                  فعال کردن کادویی
                </button>
              </div>
            </div>

            <div className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 overflow-hidden">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-8 text-white text-center">
                <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-5xl">💎</span>
                </div>
                <h3 className="text-2xl font-bold">تضمین کمترین قیمت</h3>
              </div>
              <div className="p-8 space-y-4">
                <p className="text-gray-600 leading-7">
                  اگر همون محصول رو در فروشگاه معتبر دیگه با قیمت کمتر پیدا کردید، اختلاف قیمت رو دو برابر برگردونیم!
                </p>
                <div className="bg-yellow-50 border-2 border-dashed border-yellow-400 rounded-2xl p-6 text-center">
                  <p className="text-4xl font-bold text-yellow-600">۱۰۰٪ بازگشت وجه</p>
                </div>
                <button className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-4 rounded-2xl font-bold hover:scale-105 transition transform">
                  جزئیات تضمین قیمت
                </button>
              </div>
            </div>
          </div>

          <div className="mt-24 text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-12">چرا بیش از ۵۰٬۰۰۰ نفر به ما اعتماد کردن؟</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-2xl font-bold text-primary-600">
              <div className="bg-white rounded-2xl py-8 shadow-lg">۵۰٬۰۰۰+ مشتری</div>
              <div className="bg-white rounded-2xl py-8 shadow-lg">۴.۹★ امتیاز</div>
              <div className="bg-white rounded-2xl py-8 shadow-lg">۲۴/۷ پشتیبانی</div>
              <div className="bg-white rounded-2xl py-8 shadow-lg">ارسال رایگان</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}