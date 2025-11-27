import { blogPosts } from "../../../../data/blogPosts";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const post = blogPosts.find(p => p.slug === slug);

  if (!post) notFound();

  return (
    <>
      <section className="pt-24 pb-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-primary-600 text-sm mb-4">{post.date}</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">{post.title}</h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 leading-8 space-y-6">
            <p className="text-xl text-gray-600 mb-8">{post.excerpt}</p>
            <div className="bg-gray-50 p-8 rounded-2xl">
              <h2 className="text-2xl font-bold mb-4">محتوای کامل مقاله</h2>
              <p>اینجا می‌تونی هر چقدر دوست داری متن، تصویر، لیست، کد و نکته آموزشی اضافه کنی.</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
              <p className="mt-4">مثلاً روتین پوستی، ترفندهای آرایش، معرفی محصول و...</p>
            </div>
          </div>

          <div className="mt-12">
            <Link href="/blog" className="inline-flex items-center text-primary-600 font-bold hover:text-primary-700 transition">
              ← بازگشت به وبلاگ
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}