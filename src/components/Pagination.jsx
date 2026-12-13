import { useState } from 'react';

const pages = [1, 2, 3];

export default function Pagination() {
  const [currentPage, setCurrentPage] = useState(1);

  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === pages.length;

  return (
    <nav className="flex border border-soft rounded-md overflow-hidden text-sm font-bold">
      <button
        onClick={() => setCurrentPage(1)}
        disabled={isFirstPage}
        className="px-6 py-6 bg-[#F3F3F3] text-soft disabled:cursor-not-allowed enabled:text-primary enabled:bg-white"
      >
        First
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => setCurrentPage(page)}
          className={`px-5 py-6 border-l border-[#E9E9E9] ${
            page === currentPage ? 'bg-primary text-white' : 'bg-white text-primary'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={isLastPage}
        className="px-6 py-6 border-l border-[#E9E9E9] bg-white text-primary disabled:bg-[#F3F3F3] disabled:text-soft disabled:cursor-not-allowed"
      >
        Next
      </button>
    </nav>
  );
}