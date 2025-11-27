import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-purple-900 via-purple-800 to-purple-700 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* ستون اول - برند */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-wider text-purple-100">عالیه اسدیان</h2>
            <p className="text-purple-200 text-sm leading-relaxed max-w-xs">
              مرجع تخصصی لوازم آرایشی اورجینال با ضمانت اصالت و ارسال سریع به سراسر ایران
            </p>
            <div className="flex gap-5">
              <a href="#" className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition backdrop-blur-sm">
                <i className="bi bi-instagram text-xl"></i>
              </a>
              <a href="#" className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition backdrop-blur-sm">
                <i className="bi bi-telegram text-xl"></i>
              </a>
              <a href="#" className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition backdrop-blur-sm">
                <i className="bi bi-whatsapp text-xl"></i>
              </a>
            </div>
          </div>

          {/* ستون دوم - لینک‌های سریع */}
          <div>
            <h3 className="text-lg font-bold mb-6 pb-2 border-b border-purple-500 inline-block">لینک‌های سریع</h3>
            <ul className="space-y-4 text-purple-100">
              <li><Link href="/" className="hover:text-white transition">صفحه اصلی</Link></li>
              <li><Link href="/products" className="hover:text-white transition">همه محصولات</Link></li>
              <li><Link href="/blog" className="hover:text-white transition">وبلاگ</Link></li>
              <li><Link href="/about" className="hover:text-white transition">درباره ما</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">تماس با ما</Link></li>
            </ul>
          </div>

          {/* ستون سوم - دسته‌بندی محصولات */}
          <div>
            <h3 className="text-lg font-bold mb-6 pb-2 border-b border-purple-500 inline-block">دسته‌بندی محصولات</h3>
            <ul className="space-y-4 text-purple-100">
              <li><Link href="/products?category=لب" className="hover:text-white transition">محصولات لب</Link></li>
              <li><Link href="/products?category=چشم" className="hover:text-white transition">محصولات چشم</Link></li>
              <li><Link href="/products?category=صورت" className="hover:text-white transition">کرم و پنکک</Link></li>
              <li><Link href="/products?category=پوست" className="hover:text-white transition">مراقبت پوست</Link></li>
              <li><Link href="/products?category=عطر" className="hover:text-white transition">عطر و ادکلن</Link></li>
            </ul>
          </div>

          {/* ستون چهارم - ارتباط با ما + آیکون‌های بوت‌استرپ */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold mb-6 pb-2 border-b border-purple-500 inline-block">ارتباط با ما</h3>
            <div className="space-y-5 text-purple-100 text-sm">
              <p className="flex items-center gap-3">
                <i className="bi bi-telephone-fill text-lg text-purple-300"></i>
                <span>۰۹۱۷۵۵۵۶۶۶۶</span>
              </p>
              <p className="flex items-center gap-3">
                <i className="bi bi-envelope-fill text-lg text-purple-300"></i>
                <span>info@aliyehasadian.com</span>
              </p>
              <p className="flex items-center gap-3">
                <i className="bi bi-clock-fill text-lg text-purple-300"></i>
                <span>شنبه تا پنجشنبه ۹ تا ۲۱</span>
              </p>
            </div>
            <div className="pt-4 text-purple-200 text-sm">
              © ۱۴۰۴ عالیه اسدیان - تمامی حقوق محفوظ است
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}