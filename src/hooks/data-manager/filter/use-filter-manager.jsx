import { useMemo } from "react";
import { useSearchParams } from "react-router";

const useFilterManager = (lastPages, pageKey, filterConfig = {}) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const filterValues = useMemo(() => {
    return Object.fromEntries(
      Object.entries(filterConfig).map(([key, config]) => [
        key,
        config.multiple
          ? searchParams.get(key)?.split(",") || []
          : searchParams.get(key) || config.default,
      ]),
    );
  }, [searchParams, filterConfig]);

  const apiFilters = useMemo(() => {
    return Object.fromEntries(
      Object.entries(filterConfig).map(([key, config]) => [
        key,
        config.multiple ? filterValues[key].join(",") : filterValues[key],
      ]),
    );
  }, [filterValues, filterConfig]);

  const handleFilterChange = (values) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      let hasActualChange = false;

      Object.entries(filterConfig).forEach(([key, config]) => {
        const value = values[key];
        const isEmpty = config.multiple
          ? !value?.length
          : !value || value === config.default;

        const newValue = isEmpty
          ? null
          : config.multiple
            ? value.join(",")
            : value;
        const oldValue = prev.get(key);

        if (newValue !== oldValue) {
          hasActualChange = true;
        }

        if (isEmpty) {
          params.delete(key);
        } else {
          params.set(key, newValue);
        }
      });

      // فقط اگه واقعاً فیلتری تغییر کرده، صفحه رو ریست کن
      if (hasActualChange) {
        params.set("page", lastPages[pageKey] || 1);
      }

      return params;
    });
  };

  const resetFilters = () => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      Object.keys(filterConfig).forEach((key) => params.delete(key));
      params.set("page", lastPages[pageKey] || 1);
      return params;
    });
  };

  return { filterValues, apiFilters, handleFilterChange, resetFilters };
};

export default useFilterManager;
