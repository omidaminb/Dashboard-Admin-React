// course-category-filter.jsx
import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import DefaultSelectableInput from "../../form/default-selectable-input";
import { courseFilters } from "../../../helper/filter-config";

const CourseFilter = ({ defaultValues, onFilterChange }) => {
  const { watch, register, reset } = useForm({ defaultValues });

  const watchedValues = watch();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const normalized = {
      ...watchedValues,
      levels: Array.isArray(watchedValues.levels)
        ? watchedValues.levels
        : watchedValues.levels
          ? [watchedValues.levels]
          : [],
      category: Array.isArray(watchedValues.category)
        ? watchedValues.category
        : watchedValues.category
          ? [watchedValues.category]
          : [],
    };
    onFilterChange(normalized);
  }, [JSON.stringify(watchedValues)]);

  const prevDefaultValuesRef = useRef(JSON.stringify(defaultValues));

  useEffect(() => {
    const stringified = JSON.stringify(defaultValues);
    if (stringified !== prevDefaultValuesRef.current) {
      prevDefaultValuesRef.current = stringified;
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  return (
    <form noValidate style={{ position: "relative" }}>
      <div className="d-flex flex-wrap gap-5 gap-sm-6 justify-content-start align-items-start mb-5 mb-md-0">
        <DefaultSelectableInput
          type={courseFilters.sort.type}
          name={courseFilters.sort.name}
          label={courseFilters.sort.label}
          register={register}
          options={courseFilters.sort.options}
        />
        <DefaultSelectableInput
          type={courseFilters.levels.type}
          name={courseFilters.levels.name}
          label={courseFilters.levels.label}
          register={register}
          options={courseFilters.levels.options}
        />
        <DefaultSelectableInput
          type={courseFilters.category.type}
          name={courseFilters.category.name}
          label={courseFilters.category.label}
          register={register}
          options={courseFilters.category.options}
        />
      </div>
    </form>
  );
};

export default CourseFilter;
