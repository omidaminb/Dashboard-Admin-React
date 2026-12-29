// search-form.jsx
import { useForm } from "react-hook-form";
import DefaultInput from "./default-Input";
import { useEffect, useRef, useState } from "react";
import { IoClose } from "react-icons/io5";

const SearchForm = ({ defaultValue, onSearch }) => {
  const { register, handleSubmit, watch, setFocus, setValue } = useForm({
    defaultValues: { search: defaultValue },
  });

  const searchValue = watch("search");
  const [submittedSearch, setSubmittedSearch] = useState(defaultValue || "");
  const hasUserTypedRef = useRef(false);

  useEffect(() => {
    if (searchValue) {
      hasUserTypedRef.current = true;
    }

    if (!searchValue?.trim() && hasUserTypedRef.current) {
      const timer = setTimeout(() => {
        onSearch("");
        setSubmittedSearch("");
        hasUserTypedRef.current = false;
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [searchValue]);

  const onSubmit = (data) => {
    onSearch(data.search);
    setSubmittedSearch(data.search);
    setTimeout(() => setFocus("search"), 0);
  };

  const handleClear = () => {
    setValue("search", "");
    setSubmittedSearch("");
    hasUserTypedRef.current = false;
    onSearch("");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-3 mt-md-0">
      {" "}
      <DefaultInput
        label="جستجو"
        name="search"
        register={register}
        type="search"
      />
      {submittedSearch?.trim() && (
        <div className="d-flex align-items-center gap-1 mt-1 mb-2">
          <span style={{ fontSize: "0.85rem", color: "#475569" }}>
            نتایج جستجو برای: {submittedSearch}
          </span>
          <IoClose
            onClick={handleClear}
            style={{ cursor: "pointer", color: "#475569", fontSize: "1rem" }}
          />
        </div>
      )}
    </form>
  );
};

export default SearchForm;
