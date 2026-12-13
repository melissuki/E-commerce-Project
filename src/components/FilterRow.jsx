import { LayoutGrid, List } from 'lucide-react';

export default function FilterRow() {
  return (
    <section className="flex justify-center bg-white">
      <div className="flex flex-col md:flex-row md:justify-between items-center gap-6 w-full max-w-6xl px-10 py-6">
        <p className="text-sm font-bold text-muted">Showing all 12 results</p>

        <div className="flex items-center gap-4">
          <span className="text-sm font-bold text-muted">Views:</span>
          <button className="flex items-center justify-center w-[46px] h-[46px] border border-[#ECECEC] rounded text-dark">
            <LayoutGrid size={16} />
          </button>
          <button className="flex items-center justify-center w-[46px] h-[46px] border border-[#ECECEC] rounded text-muted">
            <List size={16} />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <select className="h-[50px] px-4 bg-[#F9F9F9] border border-[#DDDDDD] rounded text-sm text-muted">
            <option>Popularity</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
          <button className="h-[50px] px-6 bg-primary text-white text-sm font-bold rounded">Filter</button>
        </div>
      </div>
    </section>
  );
}