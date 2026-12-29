// hooks/useSearchManager.js
import { useSearchParams } from "react-router";

const useSearchManager = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultSearch = searchParams.get("search") || "";

  const handleSearch = (value) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      if (value) {
        params.set("search", value);
        params.set("page", 1);
      } else {
        params.delete("search");
      }
      return params;
    });
  };

  return {
    defaultSearch,
    handleSearch,
    searchValue: searchParams.get("search") || "",
  };
};

export default useSearchManager;
