import CourseList from "../features/courses/components/course-list";
import { useInfiniteCourseList } from "../core/hooks/useService";
import DataManager from "../components/data-manager/data-manager";
import Button from "../components/data-manager/button";
import SearchForm from "../components/form/search-form";
import useListFilters from "../hooks/data-manager/filter/use-list-filters";
import usePanelManager from "../hooks/data-manager/use-panel-manager";
import AddOrUpdateCourse from "../features/courses/components/add-or-update-course";
import FilterCourses from "../features/courses/components/filter-Courses";
import { useEffect, useRef } from "react";
import Loader from "../components/skeleton-loading/loader";
import useFilterLoading from "../hooks/data-manager/filter/use-filter-loading";
import useFirstLoad from "../hooks/use-first-load";
import CourseCategoryFilterActionButtons from "../components/filter/course-filter/course-category-filter-action-buttons";
import useMediaQuery from "../hooks/use-media-query";

const Courses = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  const {
    defaultSearch,
    handleSearch,
    filterValues,
    handleFilterChange,
    resetFilters,
    apiFilters,
  } = useListFilters("courses", {
    sort: { default: "default", multiple: false },
    levels: { multiple: true },
    category: { multiple: true },
  });

  // Panel manager
  const {
    showAddPanel,
    setShowAddPanel,
    handleAddToggle,
    showFilterPanel,
    setShowFilterPanel,
    handleFilterToggle,
  } = usePanelManager({ hasDelete: false, itemType: "course" });

  //get courses
  const {
    data: coursesData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isFetching,
    isError,
  } = useInfiniteCourseList(8, apiFilters);

  const flatCoursesData =
    coursesData?.pages?.flatMap((page) => page.data) || [];
  const totalCoursesCount = coursesData?.pages?.[0]?.totalRecords ?? 0;
  const isFilterLoading = useFilterLoading(apiFilters, isFetching);

  const observerRef = useRef(null);

  useEffect(() => {
    if (!hasNextPage || isFetchingNextPage) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) fetchNextPage();
      },
      { root: null, rootMargin: "400px", threshold: 0 },
    );
    if (observerRef.current) observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const isFirstLoad = useFirstLoad(isLoading);

  if (isError) {
    return <h3>"❌ خطایی در دیافت اطلاعات رخ داده است"</h3>;
  }

  return (
    <div className="row">
      <div className="col-12 courses-container">
        <div className="position-relative">
          {isLoading && isFirstLoad.current && (
            <div className="loader-container">
              <Loader size="0.8px" color="#6c757d" />
            </div>
          )}
          <SearchForm defaultValue={defaultSearch} onSearch={handleSearch} />
          <DataManager>
            <Button onClick={handleAddToggle}>افزودن دوره جدید</Button>
            <Button onClick={handleFilterToggle}>فیلتر</Button>
          </DataManager>
          <FilterCourses
            resetFilters={resetFilters}
            coursesDataLength={totalCoursesCount}
            isLoading={isFilterLoading}
            defaultValues={filterValues}
            onFilterChange={handleFilterChange}
            isOpen={showFilterPanel}
            onClose={() => setShowFilterPanel(false)}
          />
          <AddOrUpdateCourse
            setShowAddCategory={setShowAddPanel}
            isOpen={showAddPanel}
          />
        </div>
        <CourseList
          coursesData={flatCoursesData}
          isLoading={isLoading}
          isFetchingNextPage={isFetchingNextPage}
          observerRef={observerRef}
        />
      </div>
      <div
        className="d-flex justify-content-center align-items-center gap-1 mb-1 filter-btn-wrapper-mobile"
        style={
          showFilterPanel && isMobile
            ? {
                transform: "translateY(0)",
                opacity: "1",
                visibility: "visible",
              }
            : undefined
        }
      >
        <CourseCategoryFilterActionButtons
          resetFilters={resetFilters}
          onClose={() => setShowFilterPanel(false)}
          isLoading={isFilterLoading}
          coursesDataLength={totalCoursesCount}
        />
      </div>
    </div>
  );
};

export default Courses;
