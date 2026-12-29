import React from "react";
import Loader from "./loader";
import DefaultSkeletonLoading from "./default-skeleton-loading";
import "./skeleton-loading.css";

const SkeletonCourseDetails = () => {
  return (
    <div className="d-flex flex-column gap-4 align-items-center justify-content-center mt-5">
      <Loader />
      <DefaultSkeletonLoading
        height="300px"
        classes="course-details-skeleton mt-5"
      />
      <DefaultSkeletonLoading height="20px" classes="course-details-skeleton" />
      <DefaultSkeletonLoading height="60px" classes="course-details-skeleton" />
    </div>
  );
};

export default SkeletonCourseDetails;
