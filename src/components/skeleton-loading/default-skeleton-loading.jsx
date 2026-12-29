import "./skeleton-loading.css";

const DefaultSkeletonLoading = ({
  height = "30px",
  width = "100%",
  borderRadius = "0px",
  classes = "",
  count = 1,
}) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={`sleleton-holder ${classes}`}
          style={{
            "--skeleton-height": height,
            "--skeleton-width": width,
            "--skeleton-radius": borderRadius,
          }}
        ></div>
      ))}
    </>
  );
};

export default DefaultSkeletonLoading;
