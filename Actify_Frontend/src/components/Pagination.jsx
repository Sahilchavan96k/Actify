import Icon from './Icon.jsx';
function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  return <div className="pagination"><button className="page-arrow" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage <= 1} aria-label="Previous page"><Icon name="chevronLeft" size={16} /></button>{pages.map((page) => <button key={page} className={`page-number ${page === currentPage ? 'current' : ''}`} onClick={() => onPageChange(page)}>{page}</button>)}<button className="page-arrow" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage >= totalPages} aria-label="Next page"><Icon name="chevronRight" size={16} /></button></div>;
}

export default Pagination;
