"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700 text-3xl order-1"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>

          <nav className="hidden md:flex items-center space-x-8 space-x-reverse order-2">
            <Link href="/" className="text-gray-700 hover:text-primary-600 transition font-medium">صفحه اصلی</Link>
            <Link href="/products" className="text-gray-700 hover:text-primary-600 transition font-medium">محصولات</Link>
            <Link href="/services" className="text-gray-700 hover:text-primary-600 transition font-medium">خدمات</Link>
            <Link href="/blog" className="text-gray-700 hover:text-primary-600 transition font-medium">وبلاگ</Link>
            <Link href="/about" className="text-gray-700 hover:text-primary-600 transition font-medium">درباره ما</Link>
            <Link href="/contact" className="text-gray-700 hover:text-primary-600 transition font-medium">تماس با ما</Link>
            <Link href="/auth" className="bg-primary-600 text-white px-6 py-2.5 rounded-xl hover:bg-primary-700 transition font-bold">
              ورود / ثبت‌نام
            </Link>
          </nav>

          <div className="flex items-center order-3">
            <Link href="/" className="text-2xl md:text-3xl font-bold text-primary-600 whitespace-nowrap">
              فروشگاه عالیه اسدیان
            </Link>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden bg-white border-t border-gray-200 py-6">
            <div className="flex flex-col space-y-5 px-4">
              <Link href="/" className="text-gray-700 hover:text-primary-600 transition text-lg font-medium">صفحه اصلی</Link>
              <Link href="/products" className="text-gray-700 hover:text-primary-600 transition text-lg font-medium">محصولات</Link>
              <Link href="/services" className="text-gray-700 hover:text-primary-600 transition text-lg font-medium">خدمات</Link>
              <Link href="/blog" className="text-gray-700 hover:text-primary-600 transition text-lg font-medium">وبلاگ</Link>
              <Link href="/about" className="text-gray-700 hover:text-primary-600 transition text-lg font-medium">درباره ما</Link>
              <Link href="/contact" className="text-gray-700 hover:text-primary-600 transition text-lg font-medium">تماس با ما</Link>
              <Link href="/auth" className="bg-primary-600 text-white text-center py-4 rounded-xl text-lg font-bold">ورود / ثبت‌نام</Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}