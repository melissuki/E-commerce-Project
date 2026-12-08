import ProductCard from './ProductCard';
import { bestsellerProducts } from '../data/products';

export default function BestsellerProducts() {
  return (
    <section className="flex justify-center bg-white">
      <div className="flex flex-col items-center gap-20 w-full max-w-6xl px-10 py-20">
        <div className="flex flex-col items-center gap-2.5 text-center">
          <h4 className="text-xl text-muted">Featured Products</h4>
          <h3 className="text-2xl font-bold text-dark">BESTSELLER PRODUCTS</h3>
          <p className="text-sm text-muted">Problems trying to resolve the conflict between</p>
        </div>

        <div className="flex flex-wrap justify-center gap-[30px]">
          {bestsellerProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}