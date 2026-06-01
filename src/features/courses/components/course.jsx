import React, { memo } from "react";
import { FaRegComment } from "react-icons/fa";
import { FaRegClock } from "react-icons/fa";
import { Link } from "react-router";

const Course = memo(({ course }) => {
  return (
    <div className="card course-card" style={{ height: "100%" }}>
      <img src={course.image} alt="title" className="card-img-top" />
      <div className="card-header px-4 pt-4 pb-0">
        <div className="badge bg-primary my-2 fwbol'">
          {course.level === 1
            ? "مقدماتی"
            : course.level === 2
              ? "متوسط"
              : course.level === 3
                ? "پیشرفته"
                : "حرفه ای"}
        </div>
        <h3 className="mb-2 mt-2 text-truncate-2 course-title">
          <Link to={`courses/${course.id}`}>{course.title}</Link>
        </h3>
      </div>
      <div className="card-body px-4 pt-2">
        <p className="text-truncate-3">{course.description}</p>
      </div>
      <div className="card-footer card-footer-style fs-sm d-flex align-items-center fw-bolder text-secondary justify-content-between">
        <div className="d-flex align-items-center gap-1">
          <FaRegClock />
          {course.duration}
        </div>
        <div className="d-flex align-items-center gap-1">
          <FaRegComment />
          {`${course.reviewsCount} نظر`}
        </div>
      </div>
    </div>
  );
});

export default Course;
