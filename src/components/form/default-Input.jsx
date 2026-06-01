import React, { useEffect } from "react";

const DefaultInput = ({
  label,
  name,
  register,
  validationRules = {},
  errors,
  isValid,
  type = "text",
  ...rest
}) => {
  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <input
        type={type}
        {...register(name, validationRules)}
        className={`form-control form-control-lg ${errors[name] && "is-invalid"} ${isValid && "is-valid"} `}
        {...rest}
      />
      {errors[name] && (
        <p className="text-danger small fw-border mt-1">
          {errors[name]?.message}
        </p>
      )}
    </div>
  );
};

export default DefaultInput;
