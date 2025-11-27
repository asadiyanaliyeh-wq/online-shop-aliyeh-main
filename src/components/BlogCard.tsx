import Link from "next/link";
import Image from "next/image";

type BlogCardProps = {
  title: string;
  excerpt: string;
  date: string;
  slug: string;
  image: string;   
};

export default function BlogCard({ title, excerpt, date, slug, image }: BlogCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
      <div className="relative aspect-video bg-gray-100 overflow-hidden">
        <Image
          src={image}   
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      </div>

      <div className="p-6">
        <p className="text-primary-600 text-sm font-bold mb-2">{date}</p>
        <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 mb-5 line-clamp-3 leading-relaxed">{excerpt}</p>
        <Link
          href={`/blog/${slug}`}
          className="inline-flex items-center gap-2 text-primary-600 font-bold hover:text-primary-700 transition"
        >
          بیشتر بخوانید
          <i className="bi bi-arrow-left text-lg"></i>
        </Link>
      </div>
    </div>
  );
}