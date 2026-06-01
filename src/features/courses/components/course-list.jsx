import React from "react";
import Course from "./course";

const CourseList = ({ coursesData }) => {
  return (
    <>
      <div className="row course-row">
        {coursesData?.map((course) => (
          <div
            className="col-12 col-md-6 col-xl-4 col-xxl-3
          "
            key={course.id}
          >
            <Course course={course} />
          </div>
        ))}
      </div>
    </>
  );
};

export default CourseList;
