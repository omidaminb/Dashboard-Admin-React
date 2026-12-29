import React from "react";

const DefaultTextarea = ({
  label,
  name,
  register,
  validationRules = {},
  errors = {},
  rows = 4,
  ...rest
}) => {
  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <textarea
        {...register(name, validationRules)}
        className={`form-control form-control-lg text-area-default ${errors[name] ? "is-invalid" : ""}`}
        rows={rows}
        {...rest}
      />
      {errors[name] && (
        <p className="text-danger small mt-1">{errors[name]?.message}</p>
      )}
    </div>
  );
};

export default DefaultTextarea;
