import React from "react";
import Loader from "../skeleton-loading/loader";

const Formactions = ({
  type,
  isPending = false,
  isError = false,
  isSuccess = false,
  responseError,
  submitText = "ثبت تغییرات",
  pendingText = <Loader />,
  successMessage = "عملیات با موفقیت انجام شد ...",
  className = "",
  ...rest
}) => {
  return (
    <>
      <button
        type={type}
        disabled={isPending}
        className={`btn btn-lg d-flex justify-content-center align-items-center ${className}`}
        {...rest}
      >
        {isPending ? pendingText : submitText}
      </button>
      {(isSuccess || isError) && (
        <div>
          {isSuccess && (
            <div className="alert alert-success text-success p-2 mt-3">
              {successMessage}
            </div>
          )}
          {isError && (
            <div className="alert alert-danger d-flex flex-column text-end text-danger p-2 mt-3 ">
              {responseError?.errors && Array.isArray(responseError.errors) ? (
                responseError?.errors?.map((err, index) => (
                  <div key={index} className="mb-0">
                    {err.message}
                  </div>
                ))
              ) : (
                <div className="mb-0">{responseError?.message}</div>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default Formactions;
