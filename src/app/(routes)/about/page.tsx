export default function AboutPage() {
  return (
    <>
      <section className="relative pt-32 pb-24 bg-gradient-to-br from-primary-700 via-purple-600 to-pink-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400 rounded-full blur-3xl opacity-40 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400 rounded-full blur-3xl opacity-40 animate-pulse delay-700"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            فروشگاه عالیه اسدیان
          </h1>
          <p className="text-2xl md:text-3xl opacity-95 max-w-5xl mx-auto font-medium">
            جایی که زیبایی، اصالت و اعتماد با هم ملاقات می‌کنن
          </p>
          <div className="mt-12 inline-flex items-center gap-4 bg-white bg-opacity-20 backdrop-blur-lg rounded-full px-8 py-4">
            <i className="bi bi-crown-fill text-5xl text-yellow-400"></i>
            <span className="text-2xl font-bold">از سال ۱۳۹۸ تا امروز، همراه شما</span>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50 -mt-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="group bg-white rounded-3xl shadow-2xl p-10 text-center hover:shadow-3xl hover:-translate-y-6 transition-all duration-500">
              <div className="w-28 h-28 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 text-white text-6xl shadow-2xl">
                <i className="bi bi-shield-check"></i>
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-5">ضمانت ۱۰۰٪ اصالت</h3>
              <p className="text-xl text-gray-600 leading-relaxed">
                تمام محصولات مستقیم از نمایندگی‌های رسمی وارد می‌شن. هولوگرام و کد اصالت روی هر کالا
              </p>
            </div>

            <div className="group bg-white rounded-3xl shadow-2xl p-10 text-center hover:shadow-3xl hover:-translate-y-6 transition-all duration-500">
              <div className="w-28 h-28 bg-gradient-to-br from-blue-400 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-8 text-white text-6xl shadow-2xl">
                <i className="bi bi-truck"></i>
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-5">ارسال اکسپرس و رایگان</h3>
              <p className="text-xl text-gray-600 leading-relaxed">
                خرید بالای ۵۰۰ هزار تومان → ارسال رایگان به تمام ایران<br />
                مشهد: همان روز | شهرستان: ۲۴–۴۸ ساعت
              </p>
            </div>

            <div className="group bg-white rounded-3xl shadow-2xl p-10 text-center hover:shadow-3xl hover:-translate-y-6 transition-all duration-500">
              <div className="w-28 h-28 bg-gradient-to-br from-orange-400 to-red-600 rounded-full flex items-center justify-center mx-auto mb-8 text-white text-6xl shadow-2xl">
                <i className="bi bi-arrow-repeat"></i>
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-5">۷ روز بازگشت آسان</h3>
              <p className="text-xl text-gray-600 leading-relaxed">
                پشیمون شدی؟ بدون سوال و بدون شرط<br />
                کالا رو برگردون، پولت رو همون لحظه پس بگیر!
              </p>
            </div>
          </div>

          <div className="mt-24 bg-gradient-to-r from-primary-600 to-purple-700 rounded-3xl p-16 text-white text-center shadow-2xl">
            <h2 className="text-5xl font-bold mb-8">بیش از ۱۰۰٬۰۰۰ مشتری راضی</h2>
            <div className="flex justify-center gap-6 text-6xl mb-8">
              <i className="bi bi-star-fill text-yellow-400"></i>
              <i className="bi bi-star-fill text-yellow-400"></i>
              <i className="bi bi-star-fill text-yellow-400"></i>
              <i className="bi bi-star-fill text-yellow-400"></i>
              <i className="bi bi-star-fill text-yellow-400"></i>
            </div>
            <p className="text-2xl opacity-90">
              ما فقط یه فروشگاه نیستیم — یه خانواده بزرگ از عاشقان زیبایی هستیم
            </p>
          </div>
        </div>
      </section>
    </>
  );
}