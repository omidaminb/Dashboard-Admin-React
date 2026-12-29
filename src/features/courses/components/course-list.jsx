import SkeletonCard from "../../../components/skeleton-loading/skeleton-card";
import NotResulsFound from "../../../components/not-resuls-found";
import useMediaQuery from "../../../hooks/use-media-query";
import Course from "./course";

const CourseList = ({
  coursesData,
  isLoading,
  isFetchingNextPage,
  observerRef,
}) => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const skeletonCount = isMobile ? 2 : 4;

  if (isLoading) {
    return (
      <div className="row course-row">
        {[...Array(skeletonCount)].map((_, index) => (
          <div
            className="col-12 col-md-6 col-xl-4 col-xxl-3"
            key={`skeleton-${index}`}
          >
            <SkeletonCard />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="row course-row">
      {coursesData.length < 1 ? (
        <NotResulsFound />
      ) : (
        coursesData?.map((course) => (
          <div className="col-12 col-md-6 col-xl-4 col-xxl-3" key={course.id}>
            <Course course={course} />
          </div>
        ))
      )}

      {isFetchingNextPage &&
        [...Array(skeletonCount)].map((_, index) => (
          <div
            className="col-12 col-md-6 col-xl-4 col-xxl-3"
            key={`skeleton-next-${index}`}
          >
            <SkeletonCard />
          </div>
        ))}

      <div ref={observerRef} style={{ height: 1 }}></div>
    </div>
  );
};

export default CourseList;
