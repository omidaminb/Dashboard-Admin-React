import React, { useState } from "react";
import { useCustomQuery } from "@core/hooks/useService";
import { fetchCourses } from "@core/serviceApi";
import CourseList from "../features/courses/components/course-list";
import AddOrUpdateCategory from "../features/categories/components/add-or-update-category";
import { useSelectedItem } from "../context/Selected-Item-Context/selected-item-context";

const Courses = () => {
  const [showAddCategory, setShowAddCategory] = useState(false);
  const { setSelectedItem } = useSelectedItem();

  const {
    data: coursesData,
    isLoading,
    isFetching,
    isError,
    error,
  } = useCustomQuery(["courses", "all-courses"], fetchCourses);

  const handleAddEditCourse = () => {
    setShowAddCategory(!showAddCategory);

    if (!showAddCategory) {
      // مقدار جدید رو چک کن
      setSelectedItem({ course: null, user: null });
    }
  };

  if (isFetching) {
    return <h4>در حال دریافت اطلاعات ...</h4>;
  }
  if (isError) {
    return <h3>❌ {error?.message || "خطایی در دیافت اطلاعات رخ داده است"}</h3>;
  }
  return (
    <div className="row">
      <div className="col-12 courses-container">
        <div className="d-flex align-items-center justify-content-between mb-5">
          <a
            className="btn btn-primary fw-bolder mt-1"
            onClick={handleAddEditCourse}
          >
            افزودن دوره جدید
          </a>
        </div>
        {showAddCategory && (
          <AddOrUpdateCategory setShowAddCategory={setShowAddCategory} />
        )}
        <CourseList coursesData={coursesData.data} />
      </div>
    </div>
  );
};

export default Courses;
