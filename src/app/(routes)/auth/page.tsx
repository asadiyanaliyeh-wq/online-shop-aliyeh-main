"use client";

import { useState } from "react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <>
      <section className="min-h-screen pt-20 pb-32 px-4 bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 -left-20 w-96 h-96 bg-purple-700 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
          <div className="absolute top-40 right-0 w-96 h-96 bg-pink-700 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-20 left-60 w-96 h-96 bg-indigo-700 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10 max-w-md mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-2xl">
              {isLogin ? "خوش آمدید!" : "به جمع ما بپیوندید"}
            </h1>
            <p className="text-xl text-pink-200 drop-shadow-lg">
              {isLogin ? "دوباره به فروشگاه عالیه اسدیان خوش آمدید" : "حساب بسازید و خرید لوکس رو شروع کنید"}
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden">
            <div className="flex">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-5 text-xl font-bold transition-all duration-500 relative ${
                  isLogin ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                ورود
                {isLogin && <span className="absolute bottom-0 left-0 right-0 h-1 bg-pink-400 rounded-t-full"></span>}
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-5 text-xl font-bold transition-all duration-500 relative ${
                  !isLogin ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                ثبت‌نام
                {!isLogin && <span className="absolute bottom-0 left-0 right-0 h-1 bg-pink-400 rounded-t-full"></span>}
              </button>
            </div>

            <div className="p-8 md:p-10">
              {isLogin ? (
                <form className="space-y-6">
                  <input
                    type="text"
                    placeholder="ایمیل یا شماره موبایل"
                    className="w-full px-6 py-5 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-4 focus:ring-pink-400/50 transition text-lg"
                  />
                  <input
                    type="password"
                    placeholder="رمز عبور"
                    className="w-full px-6 py-5 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-4 focus:ring-pink-400/50 transition text-lg"
                  />
                  <button
                    type="submit"
                    className="w-full py-5 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl font-bold text-xl shadow-xl hover:shadow-pink-500/50 hover:scale-105 transition-all duration-300"
                  >
                    ورود به حساب
                  </button>
                  <p className="text-center text-pink-200 text-sm">
                    رمز عبور را فراموش کردید؟
                  </p>
                </form>
              ) : (
                <form className="space-y-6">
                  <input
                    type="text"
                    placeholder="نام و نام خانوادگی"
                    className="w-full px-6 py-5 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-4 focus:ring-pink-400/50 transition text-lg"
                  />
                  <input
                    type="email"
                    placeholder="ایمیل"
                    className="w-full px-6 py-5 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-4 focus:ring-pink-400/50 transition text-lg"
                  />
                  <input
                    type="password"
                    placeholder="رمز عبور (حداقل ۸ کاراکتر)"
                    className="w-full px-6 py-5 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-4 focus:ring-pink-400/50 transition text-lg"
                  />
                  <button
                    type="submit"
                    className="w-full py-5 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl font-bold text-xl shadow-xl hover:shadow-pink-500/50 hover:scale-105 transition-all duration-300"
                  >
                    ایجاد حساب کاربری
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="text-center mt-10 text-pink-200 text-sm">
            با ثبت‌نام، <a href="#" className="underline hover:text-white">قوانین و شرایط</a> و <a href="#" className="underline hover:text-white">حریم خصوصی</a> را می‌پذیرید
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 15s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </>
  );
}