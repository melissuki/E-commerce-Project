import { Link } from 'react-router-dom';
import shop1 from '../assets/shop/shop-1.jpg';
import shop2 from '../assets/shop/shop-2.jpg';
import shop3 from '../assets/shop/shop-3.jpg';
import shop4 from '../assets/shop/shop-4.jpg';
import shop5 from '../assets/shop/shop-5.jpg';

const categories = [
  { id: 1, title: 'CLOTHS', itemCount: 5, image: shop1 },
  { id: 2, title: 'CLOTHS', itemCount: 5, image: shop2 },
  { id: 3, title: 'CLOTHS', itemCount: 5, image: shop3 },
  { id: 4, title: 'CLOTHS', itemCount: 5, image: shop4 },
  { id: 5, title: 'CLOTHS', itemCount: 5, image: shop5 },
];

export default function ShopCategories() {
  return (
    <section className="flex justify-center bg-light">
      <div className="flex flex-col md:flex-row gap-4 w-full max-w-6xl px-10 pb-12">
        {categories.map((category) => (
          <Link
            key={category.id}
            to="/shop"
            className="relative flex flex-col items-center justify-center gap-2.5 h-[300px] md:h-[223px] md:flex-1 overflow-hidden text-white group"
          >
            <img
              src={category.image}
              alt={category.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/25"></div>

            <h5 className="relative text-base font-bold">{category.title}</h5>
            <p className="relative text-sm">{category.itemCount} Items</p>
          </Link>
        ))}
      </div>
    </section>
  );
}