import React from "react";
import DefaultSkeletonLoading from "./default-skeleton-loading";
import "./skeleton-loading.css";

const SkeletonCard = () => {
  return (
    <div className="skeleton-card-wrapper p-4" style={{}}>
      <div className="card-img-wrapper skeleton-img-wrapper">
        <DefaultSkeletonLoading height="100%" borderRadius="5px" />
      </div>
      <div className="mt-4 mt-md-5">
        <DefaultSkeletonLoading
          height="15px"
          width="50%"
          borderRadius="10px"
          classes="mb-3"
        />
        <DefaultSkeletonLoading
          height="15px"
          width="65%"
          borderRadius="10px"
          classes="mb-3"
        />
        <DefaultSkeletonLoading
          height="15px"
          width="50%"
          borderRadius="10px"
          classes="mb-3"
        />
      </div>
      <div className="skeleton-card-footer"></div>
    </div>
  );
};

export default SkeletonCard;
