import React, { useEffect, useState } from "react";
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEyeSlash, FaSearch } from "react-icons/fa";

const DefaultInput = ({
  label,
  name,
  register,
  validationRules = {},
  errors = {},
  isValid = false,
  type = "text",
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type == "password";
  const isSearch = type == "search";
  const hasButton = isPassword || isSearch;
  const inputType = isPassword
    ? showPassword
      ? "text"
      : "password"
    : isSearch
      ? "text"
      : type;
  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <div style={{ position: "relative" }}>
        <input
          type={inputType}
          {...register(name, validationRules)}
          className={`form-control form-control-lg ${errors[name] && "is-invalid"} ${isValid && "is-valid"} `}
          style={hasButton ? { paddingLeft: "2.5rem" } : {}}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            tabIndex={-1}
            className="input-btn-icon"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
          </button>
        )}
        {isSearch && (
          <button type="submit" tabIndex={-1} className="input-btn-icon">
            <FaSearch />
          </button>
        )}
      </div>
      {errors[name] && (
        <p className="text-danger small fw-border mt-1">
          {errors[name]?.message}
        </p>
      )}
    </div>
  );
};

export default DefaultInput;
