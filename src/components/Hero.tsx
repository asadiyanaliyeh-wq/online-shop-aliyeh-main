import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
    
      <div className="absolute inset-0 bg-gradient-to-r from-primary-900 via-primary-800/90 to-purple-900/80"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight drop-shadow-2xl">
            فروشگاه عالیه اسدیان
          </h1>
          <p className="text-xl md:text-3xl lg:text-4xl text-primary-100 font-medium mb-10 max-w-4xl mx-auto drop-shadow-lg">
            بهترین و اورجینال‌ترین لوازم آرایشی و بهداشتی ایران
            <span className="block text-2xl md:text-3xl mt-4 text-yellow-300">
              ضمانت اصالت | ارسال رایگان | ۷ روز بازگشت
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12">
            <Link
              href="/products"
              className="group relative px-10 py-5 bg-white text-primary-600 text-xl md:text-2xl font-bold rounded-2xl shadow-2xl hover:shadow-pink-500/50 transition-all duration-500 hover:scale-110 hover:-translate-y-2 overflow-hidden"
            >
              <span className="relative z-10">خرید حالا</span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <i className="bi bi-bag-heart-fill ml-3 text-3xl relative z-10 group-hover:text-white transition-colors"></i>
            </Link>

            <Link
              href="/about"
              className="group px-10 py-5 bg-transparent border-4 border-white text-white text-xl md:text-2xl font-bold rounded-2xl hover:bg-white hover:text-primary-700 transition-all duration-500 hover:scale-110 hover:-translate-y-2 flex items-center gap-3"
            >
              <i className="bi bi-sparkles text-3xl"></i>
              بیشتر بدانید
            </Link>
          </div>

          <div className="mt-16 flex justify-center gap-12 text-white/90 text-lg">
            <div className="flex items-center gap-3">
              <i className="bi bi-shield-check text-3xl text-green-400"></i>
              <span>ضمانت اصالت</span>
            </div>
            <div className="flex items-center gap-3">
              <i className="bi bi-truck text-3xl text-blue-400"></i>
              <span>ارسال رایگان</span>
            </div>
            <div className="flex items-center gap-3">
              <i className="bi bi-arrow-repeat text-3xl text-yellow-400"></i>
              <span>۷ روز بازگشت</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 220" className="w-full h-32 md:h-48 fill-gray-50">
          <path d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
}