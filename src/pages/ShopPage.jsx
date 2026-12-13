import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import ShopCategories from '../components/ShopCategories';
import FilterRow from '../components/FilterRow';
import ShopProducts from '../components/ShopProducts';
import Clients from '../components/Clients';


export default function ShopPage() {

    return (
        <div className="flex flex-col">
            <section className="flex justify-center bg-light">
        <div className="flex flex-col md:flex-row md:justify-between items-center gap-4 w-full max-w-6xl px-10 py-6">
          <h2 className="text-2xl font-bold text-dark">Shop</h2>

            <nav className="flex items-center gap-4 text-sm font-bold">
            <Link to="/" className="text-dark hover:text-primary">
              Home
            </Link>
            <ChevronRight size={16} className="text-soft" />
            <span className="text-soft">Shop</span>
          </nav>
        </div>
      </section>

      <ShopCategories />
      <FilterRow />
      <ShopProducts />
      <Clients />
        </div>
    );
}