import React, { useEffect } from "react";
import _ from "lodash";
import { useSearchParams } from "react-router";

const Pagination = ({ totalPages }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = +searchParams.get("page") || 1;

  const getPagination = (number, max) => {
    if (max <= 1) return [];

    // اگه کل صفحات کمتر از ۶ باشه، همه رو نشون بده
    if (max < 6) {
      return _.times(max, (i) => i + 1);
    }

    let pages = [];
    pages.push(1);

    // صفحه ۱
    if (number === 1) {
      for (let i = 1; i <= Math.min(5, max); i++) {
        pages.push(i);
      }
      if (max > 5) {
        pages.push("...");
        pages.push(max);
      }
      pages = [...new Set(pages)];
      return pages;
    }

    // صفحه ۲ و ۳
    if (number === 2 || number === 3) {
      for (let i = 2; i <= Math.min(5, max); i++) {
        pages.push(i);
      }
      if (max > 5) pages.push("...");
      pages.push(max);
      return pages;
    }

    // برای صفحات ۴ تا max-3
    if (number >= 4 && number <= max - 3) {
      pages.push("...");
      for (let i = number - 1; i <= number + 1; i++) {
        pages.push(i);
      }
      pages.push("...");
      pages.push(max);
      return pages;
    }

    // برای صفحات نزدیک به آخر (max-2, max-1, max)
    if (number > max - 3) {
      pages.push("...");
      for (let i = max - 4; i <= max; i++) {
        if (i > 1) pages.push(i);
      }
      return pages;
    }

    return pages;
  };

  const pages = getPagination(currentPage, totalPages);

  // برای لود اول اگر پیج تنظیم نشده بود صفحه اول و نشون بده
  useEffect(() => {
    if (!searchParams.get("page")) {
      setSearchParams({ page: 1 });
    }
  }, []);

  const prevPage = () => {
    if (currentPage > 1) {
      setSearchParams({ page: currentPage - 1 });
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setSearchParams({ page: currentPage + 1 });
    }
  };

  const handlePageClick = (page) => {
    if (page !== "...") {
      setSearchParams({ page });
    }
  };

  return (
    <ul className="pagination gap-1">
      <li
        className={`page-item ${currentPage === 1 ? "disabled opacity-50" : ""}`}
        onClick={prevPage}
      >
        <a className="page-link">قبلی</a>
      </li>
      {pages.map((page, index) => (
        <li
          key={`${page}-${index}`}
          className={`page-item ${page === currentPage ? "active" : ""} ${page === "..." ? "disabled" : ""}`}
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
    </ul>
  );
};

export default Pagination;
