import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import ShopCategories from '../components/ShopCategories';
import FilterRow from '../components/FilterRow';
import ShopProducts from '../components/ShopProducts';
import Clients from '../components/Clients';
import { fetchProducts } from '../store/actions/productActions';


export default function ShopPage() {

  const dispatch = useDispatch();
  const { categoryId } = useParams();
  const limit = useSelector((state) => state.product.limit);
  const [page, setPage] = useState(1);

    const [prevCategoryId, setPrevCategoryId] = useState(categoryId);
  if (categoryId !== prevCategoryId) {
    setPrevCategoryId(categoryId);
    setPage(1);
  }
  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const [options, setOptions] = useState({ filter: '', sort: '' });
  const handleApply = (newOptions) => {
    setOptions(newOptions);
    setPage(1);
  }

  useEffect(() => {
    dispatch(fetchProducts({category: categoryId, filter: options.filter, sort: options.sort, limit, offset: (page - 1) * limit,}));
  }, [dispatch, categoryId, options, page, limit]);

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
      <FilterRow onApply={handleApply} />
      <ShopProducts page={page} onPageChange={handlePageChange}/>
      <Clients />
        </div>
    );
}