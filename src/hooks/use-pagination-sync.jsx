import { useCallback, useEffect } from "react";

/**
 * صفحه‌بندی رو با دیتای واقعی fetch‌شده sync نگه می‌داره و هندلر حذف رو هم می‌سازه:
 * ۱. totalPages رو کش می‌کنه تا موقع لودینگ عدد قبلی رو نشون بده
 * ۲. اگه صفحه‌ی فعلی نامعتبر شد (مثلاً بعد حذف آخرین آیتم یه صفحه)، برمی‌گرده به صفحه‌ی معتبر
 * ۳. یه هندلر آماده برای بعد از حذف برمی‌گردونه که صفحه رو درست تنظیم کنه
 */
const usePaginationSync = ({
  data,
  isFetching,
  page,
  updateCachedTotalPages,
  backToLastPage,
  deleteCurrentPage,
}) => {
  const totalPages = data?.totalPages;
  const itemsCount = data?.courses?.length;

  useEffect(() => {
    updateCachedTotalPages(totalPages, isFetching);
  }, [totalPages, isFetching, updateCachedTotalPages]);

  useEffect(() => {
    backToLastPage(totalPages, isFetching);
  }, [totalPages, isFetching, page, backToLastPage]);

  const setCurrentPageAfterDelete = useCallback(() => {
    deleteCurrentPage(itemsCount, totalPages);
  }, [itemsCount, totalPages, deleteCurrentPage]);

  return { setCurrentPageAfterDelete };
};

export default usePaginationSync;
