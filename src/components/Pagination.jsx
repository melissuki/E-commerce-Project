const getVisiblePages = (currentPage, totalPages) => {
  const maxVisible = 5;
  let start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, start + maxVisible - 1);
  start = Math.max(1, end - maxVisible + 1);

  const pages = [];
  for (let page = start; page <= end; page++) {
    pages.push(page);
  }
  return pages;
};

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  return (
    <nav className="flex border border-soft rounded-md overflow-hidden text-sm font-bold">
      <button
        onClick={() => onPageChange(1)}
        disabled={isFirstPage}
        className="px-6 py-6 bg-white text-primary disabled:bg-[#F3F3F3] disabled:text-soft disabled:cursor-not-allowed"
      >
        First
      </button>

      {getVisiblePages(currentPage, totalPages).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-5 py-6 border-l border-[#E9E9E9] ${
            page === currentPage ? 'bg-primary text-white' : 'bg-white text-primary hover:bg-light'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={isLastPage}
        className="px-6 py-6 border-l border-[#E9E9E9] bg-white text-primary disabled:bg-[#F3F3F3] disabled:text-soft disabled:cursor-not-allowed"
      >
        Next
      </button>
    </nav>
  );
}