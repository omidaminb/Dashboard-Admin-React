import React from "react";
import { useParams } from "react-router";
import { useCustomQuery } from "../../../core/hooks/useService";
import { fetchCourseById } from "../../../core/serviceApi";
// title
// level
// description
// duration
// chaptersCount
// topicsCount
// reviewsCount
// averageRating
// popularity
// image
function CourseDetails() {
  const { id: courseId } = useParams();

  const { data, isLoading, isFetching, isError, error } = useCustomQuery(
    ["course", courseId],
    () => fetchCourseById(courseId),
  );
  if (isFetching) {
    return <h3>در حال دریافت اطلاعات ...</h3>;
  }
  if (isError) {
    return <h3>❌ {error?.message || "خطایی در دیافت اطلاعات رخ داده است"}</h3>;
  }

  return (
    <>
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-body pt-0">
              <img
                src={data?.image}
                alt={data.title}
                className="mx-auto my-4 d-block rounded"
              />
              <div className="d-flex flex-column justify-content-center align-items-center text-center">
                <div className="badge bg-info mb-4 align-self-md-center">
                  {data.category}
                </div>
                <h2>{data.title}</h2>
                <p className="mt-2">{data.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row ">
        <div className="col-lg-3 col-xl-2 d-flex">
          <div className="card flex-fill text-center">
            <div className="card-header">
              <h3 className="card-title mb-0 mt-2">زمان آموزش</h3>
            </div>
            <div className="card-body my-0 fw-bolder">
              <h4 className="text-info fw-bolder">{data.duration}</h4>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-xl-2 d-flex">
          <div className="card flex-fill text-center">
            <div className="card-header">
              <h3 className="card-title mb-0 mt-2">سطح دوره</h3>
            </div>
            <div className="card-body my-0 fw-bolder">
              <h4 className="text-info fw-bolder">
                {data.level === 1
                  ? "مقدماتی"
                  : data.level === 2
                    ? "متوسط"
                    : data.level === 3
                      ? "پیشرفته"
                      : "حرفه ای"}
              </h4>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-xl-2 d-flex">
          <div className="card flex-fill text-center">
            <div className="card-header">
              <h3 className="card-title mb-0 mt-2"> تعداد فصل ها</h3>
            </div>
            <div className="card-body my-0 fw-bolder">
              <h4 className="text-info fw-bolder">
                {data.chaptersCount + " " + "فصل"}
              </h4>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-xl-2 d-flex">
          <div className="card flex-fill text-center">
            <div className="card-header">
              <h3 className="card-title mb-0 mt-2"> تعداد مباحث </h3>
            </div>
            <div className="card-body my-0 fw-bolder">
              <h4 className="text-info fw-bolder">
                {data.topicsCount + " " + "مبحث"}
              </h4>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-xl-2 d-flex">
          <div className="card flex-fill text-center">
            <div className="card-header">
              <h3 className="card-title mb-0 mt-2"> تعداد نظرات </h3>
            </div>
            <div className="card-body my-0 fw-bolder">
              <h4 className="text-info fw-bolder">
                {data.reviewsCount + " " + "نظر"}
              </h4>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-xl-2 d-flex">
          <div className="card flex-fill text-center">
            <div className="card-header">
              <h3 className="card-title mb-0 mt-2"> میانگین نظرات </h3>
            </div>
            <div className="card-body my-0 fw-bolder">
              <h4 className="text-info fw-bolder">
                {data.averageRating + " " + "از 5"}
              </h4>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CourseDetails;
