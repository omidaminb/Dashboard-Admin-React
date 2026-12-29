import { useMemo } from "react";

const useFieldValidation = (
  formState,
  getFieldState,
  isFirstSubmit,
  fieldNames,
) => {
  return useMemo(() => {
    const validFields = {};
    if (Array.isArray(fieldNames)) {
      fieldNames.forEach((fieldName) => {
        const fieldState = getFieldState(fieldName, formState);
        validFields[fieldName] =
          isFirstSubmit && !fieldState.invalid && fieldState.isDirty;
      });
    } else {
      const fieldState = getFieldState(fieldNames, formState);
      validFields[fieldNames] =
        isFirstSubmit && !fieldState.invalid && fieldState.isDirty;
    }
    return validFields;
  }, [formState, getFieldState, fieldNames, isFirstSubmit]);
};

export default useFieldValidation;
