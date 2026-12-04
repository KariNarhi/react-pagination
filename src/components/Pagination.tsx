import { useMediaQuery } from "../hooks/useMediaQuery";
import { getPageItems } from "../utils/pagination";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  paginate: (pageNumber: number) => void;
}

const Pagination = ({ totalPages, currentPage, paginate }: PaginationProps) => {
  // Desktop shows every page; phones show a window around the current page.
  const isDesktop = useMediaQuery("(min-width: 768px)", true);
  const isNarrow = useMediaQuery("(max-width: 399.98px)");
  const siblings = isDesktop ? Infinity : isNarrow ? 0 : 1;

  const items = getPageItems(currentPage, totalPages, siblings);
  const isFirst = currentPage <= 1;
  const isLast = currentPage >= totalPages;

  const go = (page: number, disabled = false) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (!disabled) paginate(page);
  };

  /* Prev / Next arrows around the page links */
  return (
    <nav aria-label="Posts pages">
      <ul className="pagination vc-pagination">
        <li className={isFirst ? "page-item disabled" : "page-item"}>
          <a
            onClick={go(currentPage - 1, isFirst)}
            href="!#"
            className="page-link"
            aria-label="Previous page"
            aria-disabled={isFirst}
          >
            ‹
          </a>
        </li>
        {items.map(item =>
          typeof item === "string" ? (
            <li key={item} className="page-item page-ellipsis" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={item} className={item === currentPage ? "page-item active" : "page-item"}>
              <a
                onClick={go(item)}
                href="!#"
                className="page-link"
                aria-current={item === currentPage ? "page" : undefined}
              >
                {item}
              </a>
            </li>
          )
        )}
        <li className={isLast ? "page-item disabled" : "page-item"}>
          <a
            onClick={go(currentPage + 1, isLast)}
            href="!#"
            className="page-link"
            aria-label="Next page"
            aria-disabled={isLast}
          >
            ›
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
