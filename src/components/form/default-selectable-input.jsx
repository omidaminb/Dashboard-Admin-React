import React from "react";
const DefaultSelectableInput = ({
  type,
  name,
  label,
  register,
  validationRules = {},
  errors = {},
  options,
  isColumn = true,
  sortMode = false,
}) => {
  return (
    <div className="d-flex flex-column mb-2">
      <p
        className={`selectable-input-title mb-3 ${isColumn ? "mb-3" : "selectable-input-title-margin"}`}
        style={{
          fontSize: "1rem",
        }}
      >
        {`${label} :`}
      </p>
      <div
        className={`d-flex flex-wrap gap-2 justify-content-start ${isColumn ? "flex-column" : ""}`}
      >
        <div
          className={`d-flex flex-wrap gap-2 gap-md-3 justify-content-start ${isColumn ? "flex-column" : ""}`}
        >
          {options.map((option) => {
            return (
              <React.Fragment key={option.value}>
                <label className="selectable-input-wrapper d-flex gap-1 align-items-center cursor-pointer">
                  <input
                    type={type}
                    value={option.value}
                    {...register(name, validationRules)}
                    className={`${sortMode ? "selectable-sort-input" : "selectable-input"}  ${errors[name] && "is-invalid"}`}
                  />
                  <span>{option.label}</span>
                </label>
                {errors[name] && (
                  <p className="text-danger small fw-border mt-1">
                    {errors[name]?.message}
                  </p>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DefaultSelectableInput;
