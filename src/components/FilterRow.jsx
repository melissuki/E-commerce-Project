import { useState } from 'react';
import { useSelector } from 'react-redux';
import { LayoutGrid, List } from 'lucide-react';

export default function FilterRow({ onApply }) {

  const total = useSelector((state) => state.product.total);

  const [filterText, setFilterText] = useState('');
  const [sort, setSort] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onApply({ filter: filterText.trim(), sort });
  };


  return (
    <section className="flex justify-center bg-white">
      <div className="flex flex-col md:flex-row md:justify-between items-center gap-6 w-full max-w-6xl px-10 py-6">
        <p className="text-sm font-bold text-muted">Showing all {total} results</p>

        <div className="flex items-center gap-4">
          <span className="text-sm font-bold text-muted">Views:</span>
          <button className="flex items-center justify-center w-[46px] h-[46px] border border-[#ECECEC] rounded text-dark">
            <LayoutGrid size={16} />
          </button>
          <button className="flex items-center justify-center w-[46px] h-[46px] border border-[#ECECEC] rounded text-muted">
            <List size={16} />
          </button>
        </div>

        <form 
          onSubmit={handleSubmit}
          className='flex flex-col md:flex-row items-center gap-4'

        > 
        <input 
          type="text"
          value={filterText}
          onChange={(event) => setFilterText(event.target.value)}
          placeholder='Search products...'
          className='h-[50px] px-4 bg-[#F9F9F9] border border-[#DDDDDD] rounded text-sm text-dark outline-none focus:border-primary'
        />

        <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="h-[50px] px-4 bg-[#F9F9F9] border border-[#DDDDDD] rounded text-sm text-muted"
          >
            <option value="">Sort by</option>
            <option value="price:asc">Price: Low to High</option>
            <option value="price:desc">Price: High to Low</option>
            <option value="rating:asc">Rating: Low to High</option>
            <option value="rating:desc">Rating: High to Low</option>

          </select>

          <button 
          type="submit"
          className='h-[50px] px-6 bg-primary hover:bg-success transition-colors duration-300 text-white text-sm font-bold rounded'
          >

            Filter

          </button>
        </form>
      </div>
    </section>
  );
}