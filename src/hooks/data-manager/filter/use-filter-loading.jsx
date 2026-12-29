import { useEffect, useRef, useState } from "react";

const useFilterLoading = (filters, isFetching) => {
  const filtersKey = JSON.stringify(filters);
  const prevFiltersKeyRef = useRef(filtersKey);
  const [isFilterLoading, setIsFilterLoading] = useState(false);

  // وقتی فیلتر واقعاً عوض شد، لودینگ رو فعال کن
  useEffect(() => {
    if (prevFiltersKeyRef.current !== filtersKey) {
      prevFiltersKeyRef.current = filtersKey;
      setIsFilterLoading(true);
    }
  }, [filtersKey]);

  // وقتی فچ تموم شد، لودینگ رو خاموش کن
  useEffect(() => {
    if (!isFetching && isFilterLoading) {
      setIsFilterLoading(false);
    }
  }, [isFetching, isFilterLoading]);

  return isFilterLoading;
};

export default useFilterLoading;
