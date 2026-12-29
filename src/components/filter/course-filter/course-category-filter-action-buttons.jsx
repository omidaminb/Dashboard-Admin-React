import React from "react";
import Loader from "../../skeleton-loading/loader";
import { IoMdClose } from "react-icons/io";
import useMediaQuery from "../../../hooks/use-media-query";

const CourseCategoryFilterActionButtons = ({
  resetFilters,
  onClose,
  isLoading,
  coursesDataLength,
}) => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  const handleResetFilters = () => {
    resetFilters();
    onClose();
  };

  const renderBtn = () => (
    <>
      <button
        className="btn btn-danger btn-lg d-flex justify-content-center align-items-center filter-btn-danger"
        style={{
          cursor: "pointer",
          minHeight: "40px",
          height: "40px",
          minWidth: "40px",
        }}
        onClick={handleResetFilters}
      >
        {/* حذف فیلترها */}
        {isMobile ? <IoMdClose fontSize={30} /> : "حذف فیلترها"}
      </button>
      <button
        className="btn btn-primary btn-lg d-flex justify-content-center align-items-center filter-btn-primary"
        style={{
          cursor: "pointer",
          minWidth: "120px",
          minHeight: "40px",
        }}
        onClick={onClose}
      >
        {isLoading ? (
          <Loader size="0.6px" color="#fff" />
        ) : coursesDataLength === 0 ? (
          "نتیجه‌ای یافت نشد"
        ) : (
          `مشاهده ${coursesDataLength} دوره`
        )}
      </button>
    </>
  );

  return <>{renderBtn()}</>;
};

export default CourseCategoryFilterActionButtons;
