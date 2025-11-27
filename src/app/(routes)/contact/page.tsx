export default function ContactPage() {
  return (
    <>
      <section className="relative pt-32 pb-24 bg-gradient-to-br from-primary-700 via-purple-600 to-pink-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="absolute top-10 left-10 w-96 h-96 bg-pink-400 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-400 rounded-full filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            ما همیشه کنار شماییم
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-4xl mx-auto animate-fade-in-delay">
            هر سوالی دارید، در کمتر از ۵ دقیقه جواب می‌دیم
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50 -mt-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            <div className="space-y-12">
             <div className="bg-white rounded-3xl shadow-2xl p-10 hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
  <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-4">
    <i className="bi bi-headset text-primary-600 text-5xl"></i>
    <span>اطلاعات تماس</span>
  </h2>
  <div className="space-y-8 text-lg">
    <div className="flex items-center gap-5 group">
      <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
        <i className="bi bi-telephone-fill text-2xl"></i>
      </div>
      <div>
        <p className="font-bold text-gray-800">تلفن ثابت</p>
        <p className="text-primary-600 font-bold text-xl">۰۲۱-۸۸۷۷۶۶۵۵</p>
      </div>
    </div>

    <div className="flex items-center gap-5 group">
      <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
        <i className="bi bi-whatsapp text-2xl"></i>
      </div>
      <div>
        <p className="font-bold text-gray-800">واتس‌اپ و تلگرام</p>
        <p className="text-emerald-600 font-bold text-xl">۰۹۱۷۵۵۵۶۶۶۶</p>
      </div>
    </div>

    <div className="flex items-center gap-5 group">
      <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
        <i className="bi bi-envelope-fill text-2xl"></i>
      </div>
      <div>
        <p className="font-bold text-gray-800">ایمیل پشتیبانی</p>
        <p className="text-blue-600 font-bold">support@aliyehasadian@gmail.com</p>
      </div>
    </div>

    <div className="flex items-center gap-5 group">
      <div className="w-14 h-14 bg-rose-100 rounded-full flex items-center justify-center group-hover:bg-rose-600 group-hover:text-white transition-all duration-300">
        <i className="bi bi-geo-alt-fill text-2xl"></i>
      </div>
      <div>
        <p className="font-bold text-gray-800">آدرس دفتر مرکزی</p>
        <p className="text-gray-600 leading-relaxed">مشهد - کاشمر   </p>
      </div>
    </div>
  </div>
</div>
              <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-3xl p-10 text-center">
                <h3 className="text-3xl font-bold mb-6">ساعت پاسخگویی</h3>
                <div className="space-y-4 text-xl">
                  <p className="flex items-center justify-center gap-3">
                    <span>شنبه تا پنجشنبه:</span>
                    <span className="font-bold">۹ صبح الی ۱۲ شب</span>
                  </p>
                  <p className="flex items-center justify-center gap-3">
                    <span>جمعه و تعطیلات:</span>
                    <span className="font-bold">۱۰ صبح الی ۸ شب</span>
                  </p>
                </div>
                <div className="mt-8 bg-white bg-opacity-20 rounded-2xl py-4">
                  <p className="text-2xl font-bold">همین الان پیام بدید!</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-10 lg:p-12 hover:shadow-3xl transition-all duration-500">
              <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">
                پیام خودتون رو بفرستید
              </h2>
              <form className="space-y-7">
                <div className="grid grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="نام"
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-primary-600 focus:outline-none transition text-lg"
                  />
                  <input
                    type="text"
                    placeholder="نام خانوادگی"
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-primary-600 focus:outline-none transition text-lg"
                  />
                </div>
                <input
                  type="email"
                  placeholder="ایمیل شما"
                  className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-primary-600 focus:outline-none transition text-lg"
                />
                <input
                  type="text"
                  placeholder="موضوع پیام"
                  className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-primary-600 focus:outline-none transition text-lg"
                />
                <textarea
                  placeholder="متن پیام شما..."
                  rows={8}
                  className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-primary-600 focus:outline-none transition text-lg resize-none"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary-600 to-purple-600 text-white py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 transform"
                >
                  ارسال پیام با موفقیت
                </button>
              </form>
            </div>
          </div>

          <div className="mt-20 text-center">
            <p className="text-4xl font-bold text-gray-800 mb-8">
              بیش از ۵۰٬۰۰۰ نفر به ما پیام دادن و راضی بودن
            </p>
            <div className="flex justify-center gap-12 text-5xl">
              <i className="bi bi-star-fill text-yellow-400"></i>
              <i className="bi bi-star-fill text-yellow-400"></i>
              <i className="bi bi-star-fill text-yellow-400"></i>
              <i className="bi bi-star-fill text-yellow-400"></i>
              <i className="bi bi-star-fill text-yellow-400"></i>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}