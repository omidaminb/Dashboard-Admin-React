import { useMemo } from "react";
import useSearchManager from "../use-search-manager";
import useFilterManager from "./use-filter-manager";

/**
 * ترکیب سرچ + فیلتر برای هر لیستی (دوره‌ها، دسته‌بندی‌ها، یوزرها، ادمین‌ها و ...)
 * منبع حقیقت: URL query params.
 * خروجی apiFilters آماده‌ست برای پاس دادن مستقیم به هوک فچ (useCourseList, useUserList و ...)
 */
const useListFilters = (pageKey, filterConfig = {}, lastPages = {}) => {
  const { defaultSearch, handleSearch, searchValue } = useSearchManager();

  const {
    filterValues,
    handleFilterChange,
    resetFilters,
    apiFilters: filterApiFilters,
  } = useFilterManager(lastPages, pageKey, filterConfig);

  const apiFilters = useMemo(
    () => ({ ...filterApiFilters, search: searchValue }),
    [filterApiFilters, searchValue],
  );

  return {
    defaultSearch,
    handleSearch,
    filterValues,
    handleFilterChange,
    resetFilters,
    apiFilters,
  };
};

export default useListFilters;
