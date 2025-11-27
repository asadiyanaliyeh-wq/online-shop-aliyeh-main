import Image from "next/image";

type ProductCardProps = {
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
};

export default function ProductCard({ name, price, oldPrice, image }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
      <div className="relative aspect-square bg-gray-100">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {oldPrice && (
          <span className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10">
            تخفیف ویژه
          </span>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2">{name}</h3>
        
        <div className="flex items-center gap-3 mb-4">
          {oldPrice && (
            <span className="text-gray-400 line-through text-sm">{oldPrice.toLocaleString()} تومان</span>
          )}
          <span className="text-primary-600 font-bold text-xl">
            {price.toLocaleString()} تومان
          </span>
        </div>

        <button className="w-full bg-primary-600 text-white py-3 rounded-xl@class font-semibold hover:bg-primary-700 transition flex items-center justify-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          افزودن به سبد خرید
        </button>
      </div>
    </div>
  );
}