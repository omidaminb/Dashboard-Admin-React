import React, { useEffect, useState } from "react";
import { useCustomMutation, useCustomQuery } from "../core/hooks/useService";
import { deleteCourse, fetchCategoryList } from "../core/serviceApi";
import CategoryList from "../features/categories/components/category-list";
import { useSearchParams } from "react-router";
import { keepPreviousData, useQueryClient } from "@tanstack/react-query";
import Modal from "../components/modal";
import { useLastPages } from "../context/las-page-context/last-page-context";
import { useTranslation } from "react-i18next";
import AddOrUpdateCategory from "../features/categories/components/add-or-update-category";
import useToastMutation from "../hooks/toast-mutation";
import { useSelectedItem } from "../context/Selected-Item-Context/selected-item-context";
import { toastMessages } from "../helper/toastMessages";

const CourseCategories = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null); //to delete
  const [showAddCategory, setShowAddCategory] = useState(false); //بزا شدن فرم اد و ادیت کردن
  const {
    setSelectedItem, //گرفتن اطلاعات فرم برای ادیت
  } = useSelectedItem();
  const queryClient = useQueryClient();
  const page = +searchParams.get("page") || 1; //گرفتن پیج حاضر برای گرفتن اطلاعات از کوئری
  const { updateLastPages } = useLastPages(); //context fot save last page
  const pageSize = import.meta.env.VITE_PAGE_SIZE; //constant
  const { t } = useTranslation;
  const { showPending, showSuccess, showError } = useToastMutation({
    pendingText: toastMessages.course.Delete.pending,
    successText: toastMessages.course.Delete.success,
    customOptions: {
      style: {
        fontWeight: "bold",
        borderRadius: "8px",
      },
    },
  });

  //get courses
  const {
    data: categoriesData,
    isFetching,
    isLoading,
    isError,
    error,
  } = useCustomQuery(
    ["courses", page],
    () => fetchCategoryList(page, pageSize),
    {
      placeholderData: keepPreviousData, // keep last data until load new datas
      select: (datas) => ({
        courses: datas?.data.map((data) => ({
          id: data.id,
          title: data.title,
          level: data.level,
        })),
        page: datas?.page,
        limit: datas?.limit,
        totalPages: datas?.totalPages,
      }),
    },
  );

  // save ins esion storage
  useEffect(() => {
    updateLastPages("course-categories", page);
  }, [page]);

  // گرفتن ای دی دوره برای حذف از لیست کتگوریها
  const deleteCategory = (id) => {
    setSelectedCategory(id);
    setShowDeleteModal(true);
  }; //show midal - dlelete

  // send delete to Api - از mutateasynd استفاده یمکنیم چون promise برمیگردونه برای toastify میخوایمش
  const { mutate: deleteSelectedCourse, isPending: deletePnding } =
    useCustomMutation(deleteCourse, {
      onMutate: () => {
        if (categoriesData?.courses.length <= 1) {
          setSearchParams({ page: categoriesData.totalPages - 1 });
        }
        showPending(); // موقع شروع، toast زرد رو نشون بده
      },
      onSuccess: () => {
        showSuccess(); // موفقیت → toast سبز
        queryClient.invalidateQueries({ queryKey: ["courses"] });
      },
      onError: (error) => {
        if (error.status === 400) {
          showError(error.message);
        } else {
          showError();
        }
      },
    });

  //delete course
  const handleDeleteCategory = () => {
    setShowDeleteModal(false);
    deleteSelectedCourse(selectedCategory);
  };

  const handleAddEditCourse = () => {
    setShowAddCategory(!showAddCategory);

    if (!showAddCategory) {
      // مقدار جدید رو چک کن
      setSelectedItem({ course: null, user: null });
    }
  };

  if (isLoading) {
    return <h3>در حال دریافت اطلاعات ...</h3>;
  }
  if (isError) {
    return <h3>❌ {error?.message || "خطایی در دیافت اطلاعات رخ داده است"}</h3>;
  }

  return (
    <>
      <div className="row">
        <div className="col-12">
          <div className="d-flex align-items-center justify-content-between mb-5">
            <a
              className="btn btn-primary fw-bolder mt-1"
              onClick={handleAddEditCourse}
            >
              افزودن دسته جدید
            </a>
          </div>
          {showAddCategory && (
            <AddOrUpdateCategory setShowAddCategory={setShowAddCategory} />
          )}
          <CategoryList
            categoriesData={categoriesData?.courses}
            totalPages={categoriesData?.totalPages}
            isFetching={isFetching}
            deleteCategory={deleteCategory}
            setShowAddCategory={setShowAddCategory}
          />
        </div>
      </div>
      <Modal
        isOpen={showDeleteModal}
        open={setShowDeleteModal}
        title="حذف"
        body="آیا از حذف این دسته اطمینان دارید ؟"
      >
        <button
          onClick={() => setShowDeleteModal(false)}
          type="button"
          className="btn btn-secondary fw-bold"
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary fw-bold"
          onClick={handleDeleteCategory}
        >
          حذف
        </button>
      </Modal>
    </>
  );
};

export default CourseCategories;
