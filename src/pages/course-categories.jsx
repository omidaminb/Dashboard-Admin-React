import React, { useState } from "react";
import { useCourseList } from "../core/hooks/useService";
import CategoryList from "../features/categories/components/category-list";
import Modal from "../components/modal/modal";
import AddOrUpdateCategorynpm from "../features/categories/components/add-or-update-category";
import DataManager from "../components/data-manager/data-manager";
import Button from "../components/data-manager/button";
import CancelButton from "../components/modal/cancel-button";
import SearchForm from "../components/form/search-form";
import usePageManager from "../hooks/use-page-manager";
import useListFilters from "../hooks/data-manager/filter/use-list-filters";
import usePanelManager from "../hooks/data-manager/use-panel-manager";
import FilterCategories from "../features/categories/components/filter-categories";
import Loader from "../components/skeleton-loading/loader";
import useFilterLoading from "../hooks/data-manager/filter/use-filter-loading";
import usePaginationSync from "../hooks/use-pagination-sync";
import useFirstLoad from "../hooks/use-first-load";
import ActionButton from "../components/modal/delet-button";
import CourseCategoryFilterActionButtons from "../components/filter/course-filter/course-category-filter-action-buttons";
import useMediaQuery from "../hooks/use-media-query";

const CourseCategories = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  const [actionPending, setActionPending] = useState(false); //pending for delete

  // page query
  const pageSize = import.meta.env.VITE_PAGE_SIZE; //constant
  const {
    page,
    cachedTotalPages,
    updateCachedTotalPages,
    backToLastPage,
    lastPages,
    deleteCurrentPage,
  } = usePageManager("course-categories");

  // Search + Filter
  const {
    defaultSearch,
    handleSearch,
    filterValues,
    handleFilterChange,
    resetFilters,
    apiFilters,
  } = useListFilters(
    "course-categories",
    {
      sort: { default: "default", multiple: false },
      levels: { multiple: true },
      category: { multiple: true },
    },
    lastPages,
  );

  // Pannel manager
  const {
    showAddPanel,
    setShowAddPanel,
    handleAddToggle,
    showFilterPanel,
    setShowFilterPanel,
    handleFilterToggle,
    handleEditToggle,
    handleDeleteToggle,
    showDeleteModal,
    setShowDeleteModal,
  } = usePanelManager({
    itemType: "course",
  });

  //get courses
  const {
    data: categoriesData,
    isFetching,
    isLoading,
    isError,
  } = useCourseList(page, pageSize, apiFilters, {
    select: (datas) => ({
      courses: datas?.data.map((data) => ({
        id: data.id,
        title: data.title,
        averageRating: data.averageRating,
        level: data.level,
        description: data.description,
        category: data.category,
      })),
      page: datas?.page,
      limit: datas?.limit,
      totalPages: datas?.totalPages,
      totalRecords: datas?.totalRecords,
    }),
  });

  const isFilterLoading = useFilterLoading(apiFilters, isFetching);

  // pagination sync
  const { setCurrentPageAfterDelete } = usePaginationSync({
    data: categoriesData,
    isFetching,
    page,
    updateCachedTotalPages,
    backToLastPage,
    deleteCurrentPage,
  });

  // loader for first loading
  const isFirstLoad = useFirstLoad(isLoading);

  if (isError) {
    return <h3>"❌ خطایی در دیافت اطلاعات رخ داده است"</h3>;
  }

  return (
    <>
      <div className="row d-flex flex-column flex-grow-1">
        <div className="col-12 d-flex flex-column flex-grow-1">
          <div className="position-relative">
            {isLoading && isFirstLoad.current && (
              <div className="loader-container">
                <Loader size="0.8px" color="#6c757d" />
              </div>
            )}
            <SearchForm defaultValue={defaultSearch} onSearch={handleSearch} />
            <div className="d-flex flex-wrap gap-2 justify-content-start">
              <DataManager>
                <Button onClick={handleAddToggle}>افزودن دوره جدید</Button>
                <Button onClick={handleFilterToggle}>فیلتر</Button>
              </DataManager>
            </div>
            <FilterCategories
              resetFilters={resetFilters}
              coursesDataLength={categoriesData?.totalRecords ?? 0}
              isLoading={isFilterLoading}
              defaultValues={filterValues}
              onFilterChange={handleFilterChange}
              isOpen={showFilterPanel}
              onClose={() => setShowFilterPanel(false)}
            />
            <AddOrUpdateCategorynpm
              setShowAddCategory={setShowAddPanel}
              isOpen={showAddPanel}
            />
          </div>
          <CategoryList
            pageSize={+pageSize || 10}
            categoriesData={categoriesData?.courses ?? []}
            totalPages={
              isFetching
                ? cachedTotalPages
                : (categoriesData?.totalPages ?? cachedTotalPages)
            }
            handleEditToggle={handleEditToggle}
            handleDeleteToggle={handleDeleteToggle}
            isFetching={isFetching}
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
            coursesDataLength={categoriesData?.totalRecords ?? 0}
          />
        </div>
      </div>
      <Modal
        isOpen={showDeleteModal}
        open={setShowDeleteModal}
        isActionPending={actionPending}
        title="حذف"
        body="آیا از حذف این دسته اطمینان دارید ؟"
      >
        <CancelButton
          label="انصراف"
          isActionPending={actionPending}
          setShowDeleteModal={setShowDeleteModal}
        />
        <ActionButton
          label="حذف"
          setCurrentPage={setCurrentPageAfterDelete}
          setShowDeleteModal={setShowDeleteModal}
          setDeletePending={setActionPending}
        />
      </Modal>
    </>
  );
};

export default CourseCategories;
