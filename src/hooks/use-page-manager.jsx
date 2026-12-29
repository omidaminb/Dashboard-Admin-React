// hooks/usePageManager.js
import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { useLastPages } from "../context/las-page-context/last-page-context";

const usePageManager = (pageKey) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { lastPages, updateLastPages } = useLastPages();
  const page = +searchParams.get("page") || 1;
  const [cachedTotalPages, setCachedTotalPages] = useState(null);

  useEffect(() => {
    updateLastPages(pageKey, page);
  }, [page]);

  const updateCachedTotalPages = useCallback((totalPages, isFetching) => {
    if (totalPages && !isFetching) {
      setCachedTotalPages(totalPages);
    }
  }, []);

  const backToLastPage = useCallback(
    (totalPages, isFetching) => {
      if (totalPages > 0 && page > totalPages && !isFetching) {
        setSearchParams((prev) => {
          const params = new URLSearchParams(prev);
          params.set("page", totalPages);
          return params;
        });
      }
    },
    [page, setSearchParams],
  );

  const deleteCurrentPage = useCallback(
    (dataSize, totalPages) => {
      if (dataSize <= 1) {
        setSearchParams((prev) => {
          const params = new URLSearchParams(prev);
          params.set("page", totalPages - 1);
          return params;
        });
      }
    },
    [setSearchParams],
  );

  return {
    page,
    cachedTotalPages,
    updateCachedTotalPages,
    backToLastPage,
    searchParams,
    setSearchParams,
    lastPages,
    deleteCurrentPage,
  };
};

export default usePageManager;
