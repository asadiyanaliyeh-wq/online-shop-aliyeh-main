import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import { sampleProducts } from "../data/products";

export default function Home() {
  const bestSellers = sampleProducts.slice(0, 4);

  return (
    <>
      <Hero />
      
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
            محصولات پرفروش این هفته
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            محبوب‌ترین انتخاب‌های مشتریان ما رو از دست ندید!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map(product => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                oldPrice={product.oldPrice}
                image={product.image}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}