import ProductCard from "../../../components/ProductCard";
import { sampleProducts } from "../../../data/products";

export default function ProductsPage() {
  const discountedProducts = sampleProducts.filter(p => p.oldPrice);

  return (
    <>
      <section className="pt-24 pb-16 bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">همه محصولات</h1>
          <p className="text-xl text-gray-600">بهترین لوازم آرایشی و بهداشتی با ضمانت اصالت</p>
        </div>
      </section>

      {discountedProducts.length > 0 && (
        <section className="py-16 bg-red-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12 text-red-600">
              تخفیف‌های ویژه
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {discountedProducts.map(product => (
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
      )}

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            همه محصولات فروشگاه
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {sampleProducts.map(product => (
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