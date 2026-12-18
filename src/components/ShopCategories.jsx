import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Star } from 'lucide-react';
import { getCategoryPath } from '../utils/categoryPath';


export default function ShopCategories() {

  const categories = useSelector((state) => state.product.categories);
  const topCategories = [...categories].sort((a,b) => b.rating - a.rating).slice(0,5);

  return (
    <section className="flex justify-center bg-light">
      <div className="flex flex-col md:flex-row gap-4 w-full max-w-6xl px-10 pb-12">
        {topCategories.map((category) => (
          <Link
            key={category.id}
            to={getCategoryPath(category)}
            className="relative flex flex-col items-center justify-center gap-2.5 h-[300px] md:h-[223px] md:flex-1 overflow-hidden text-white group"
          >
            <img
              src={category.img}
              alt={category.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/25"></div>

            <h5 className="relative text-base font-bold">{category.title}</h5>
            <p className="relative text-sm">
              <Star size={14} fill="currentColor" />{category.rating}
              <span className='ml-1'> {category.gender === 'k' ? 'Kadın' : 'Erkek'} </span>
              </p>
          </Link>
        ))}
      </div>
    </section>
  );
}