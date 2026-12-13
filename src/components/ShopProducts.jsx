import ProductCard from './ProductCard';
import Pagination from './Pagination';
import { shopProducts } from '../data/products';

export default function ShopProducts() {
  return (
    <section className="flex justify-center bg-white">
      <div className="flex flex-col items-center gap-12 w-full max-w-6xl px-10 py-12">
        <div className="flex flex-wrap justify-center gap-[30px]">
          {shopProducts.map((product) => (
            <ProductCard key={product.id} product={product} imageHeight="h-[300px]" />
          ))}
        </div>

        <Pagination />
      </div>
    </section>
  );
}