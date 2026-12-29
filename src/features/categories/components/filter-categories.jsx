// features/categories/components/filter-courses.jsx
import FilterPanel from "../../../components/filter/filter-pannel";
import CourseFilter from "../../../components/filter/course-filter/course-category-filter";
import CourseCategoryFilterActionButtons from "../../../components/filter/course-filter/course-category-filter-action-buttons";
import useMediaQuery from "../../../hooks/use-media-query";

const FilterCategories = ({
  resetFilters,
  coursesDataLength,
  isLoading,
  defaultValues,
  onFilterChange,
  isOpen,
  onClose,
}) => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  return (
    <FilterPanel isOpen={isOpen} onClose={onClose}>
      {({ onClose }) => (
        <>
          <CourseFilter
            defaultValues={defaultValues}
            onFilterChange={onFilterChange}
          />
          {!isMobile && (
            <div className="d-flex justify-content-end align-items-center gap-2 mt-3">
              <CourseCategoryFilterActionButtons
                resetFilters={resetFilters}
                onClose={onClose}
                isLoading={isLoading}
                coursesDataLength={coursesDataLength}
              />
            </div>
          )}
        </>
      )}
    </FilterPanel>
  );
};

export default FilterCategories;
