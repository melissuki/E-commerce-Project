import ProductCard from './ProductCard';
import { bestsellerProducts } from '../data/products';

export default function RelatedProducts() {
  return (
    <section className="flex justify-center bg-light">
      <div className="flex flex-col gap-6 w-full max-w-6xl px-10 py-12">
        <h3 className="text-2xl font-bold text-dark text-center md:text-left">BESTSELLER PRODUCTS</h3>
        <hr className="border-[#ECECEC]" />

        <div className="flex flex-wrap justify-center gap-[30px]">
          {bestsellerProducts.map((product) => (
            <ProductCard key={product.id} product={product} imageHeight="h-[280px]" />
          ))}
        </div>
      </div>
    </section>
  );
}