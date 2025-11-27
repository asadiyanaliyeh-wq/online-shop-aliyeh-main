import BlogCard from "../../../components/BlogCard";
import { blogPosts } from "../../../data/blogPosts";

export default function BlogPage() {
  return (
    <>
      <section className="pt-24 pb-16 bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">وبلاگ زیبایی و آرایش</h1>
          <p className="text-xl text-gray-600">نکات، ترفندها و جدیدترین ترندهای دنیای زیبایی</p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogPosts.map(post => (
              <BlogCard
                key={post.id}
                title={post.title}
                excerpt={post.excerpt}
                date={post.date}
                slug={post.slug}
                image={post.image}  
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}