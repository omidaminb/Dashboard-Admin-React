// components/pagination.jsx
import { useRef } from "react";
import { useSearchParams } from "react-router";
import getPagination from "../helper/pagination";
import Loader from "./skeleton-loading/loader";

const Pagination = ({ totalPages, isFetching }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = +searchParams.get("page") || 1;
  const lastClickTimeRef = useRef(0);

  const pages = getPagination(currentPage, totalPages);

  const safeSetPage = (page) => {
    const now = Date.now();
    if (now - lastClickTimeRef.current < 400) return; // نادیده گرفتن کلیک تکراری خیلی نزدیک
    lastClickTimeRef.current = now;

    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set("page", page);
      return params;
    });
  };

  const handlePageClick = (page) => {
    if (page !== "...") {
      safeSetPage(page);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) safeSetPage(currentPage - 1);
  };

  const nextPage = () => {
    if (currentPage < totalPages) safeSetPage(currentPage + 1);
  };

  if (totalPages <= 1) return null;

  return (
    <div className="pagination-wrapper">
      <ul className="pagination gap-1">
        {isFetching ? (
          <Loader size="0.8px" color="#6c757d" classes="me-6 ms-6 mb-3" />
        ) : (
          <>
            <li
              className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
              onClick={prevPage}
            >
              <a className="page-link">قبلی</a>
            </li>
            {pages.map((page, index) => (
              <li
                key={`${page}-${index}`}
                className={`page-item ${page === currentPage ? "active" : ""} ${page === "..." ? "disabled" : ""}`}
                style={page === "..." ? { letterSpacing: "1.5px" } : {}}
                onClick={() => handlePageClick(page)}
              >
                <a className="page-link">{page}</a>
              </li>
            ))}
            <li
              className={`page-item ${currentPage === totalPages ? "disabled opacity-50" : ""}`}
              onClick={nextPage}
            >
              <a className="page-link">بعدی</a>
            </li>
          </>
        )}
      </ul>
    </div>
  );
};

export default Pagination;
