import React, { memo, useState } from "react";
import { FaRegComment } from "react-icons/fa";
import { FaRegClock } from "react-icons/fa";
import { Link } from "react-router";
import StarRating from "../../../components/star-rating";

const Course = memo(({ course }) => {
  const [onloadImg, setOnloadImg] = useState(true);

  return (
    <div className="card course-card" style={{ height: "100%" }}>
      <div className="card-img-wrapper">
        {onloadImg && (
          <div className="card-place-holder" style={{ height: "100%" }} />
        )}
        <img
          src={course.image}
          alt={course.title}
          className="card-img-top"
          onLoad={() => setOnloadImg(false)}
        />
      </div>
      <div className="card-header px-4 pt-4 pb-0">
        <div className="d-flex align-items-center justify-content-between">
          <div className="badge bg-primary my-2 fwbol'">
            {course.level === 1
              ? "مقدماتی"
              : course.level === 2
                ? "متوسط"
                : course.level === 3
                  ? "پیشرفته"
                  : "حرفه ای"}
          </div>
          <StarRating rate={course.averageRating} max={5} />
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
