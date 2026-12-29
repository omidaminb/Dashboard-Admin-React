import React, { useEffect } from "react";
import DefaultInput from "../form/default-Input";
import Formactions from "../form/form-actions";
import { useForm } from "react-hook-form";
import { newCourse } from "../../helper/course-detail";
import DefaultTextarea from "../form/default-textarea";
import DefaultSelectableInput from "../form/default-selectable-input";
import { courseFilters } from "../../helper/filter-config";
import useMediaQuery from "../../hooks/use-media-query";
import Loader from "../skeleton-loading/loader";

const defaultFormValues = {
  title: "",
  description: "",
  category: "frontend",
  levels: "1",
};

const CourseCategoryAddUpdate = ({
  onClose,
  selectedItem,
  isPending,
  mutateAsync,
}) => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isEdit = selectedItem?.action === "edit";
  const isAdd = selectedItem?.action === "add";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm({ defaultValues: defaultFormValues });

  useEffect(() => {
    if (isEdit && selectedItem?.data) {
      reset({
        title: selectedItem.data.title,
        description: selectedItem.data.description,
        levels: String(selectedItem.data.level),
        category: String(selectedItem.data.category),
      });
    } else {
      reset(defaultFormValues);
    }
  }, [selectedItem?.data, isEdit, isAdd, reset]);

  const onSubmit = async (data) => {
    // اگه ادیت بود و چیزی تغییر نکرده بود، فقط ببند، درخواستی نزن
    if (isEdit && !isDirty) {
      onClose();
      return;
    }

    const description = data.description?.trim() || newCourse.description;
    const newData = isEdit
      ? {
          id: selectedItem.data.id,
          ...data,
          level: Number(data.levels),
          description,
        }
      : { ...newCourse, ...data, level: Number(data.levels), description };
    await mutateAsync(newData).then(() => onClose());
  };

  const handleClose = () => {
    onClose();
    reset(defaultFormValues);
  };

  return (
    <form className="mb-4" onSubmit={handleSubmit(onSubmit)}>
      <DefaultInput
        label="عنوان"
        name="title"
        register={register}
        errors={errors}
        validationRules={{ required: "فیلد خالی است" }}
      />
      <DefaultTextarea label="توضیحات" name="description" register={register} />
      <div className="mb-4 d-flex flex-md-column flex-wrap gap-4 gap-sm-7 gap-md-0">
        <div className="mb-3">
          <DefaultSelectableInput
            type="radio"
            name={courseFilters.category.name}
            label={courseFilters.category.label}
            register={register}
            isColumn={isMobile ? true : false}
            options={courseFilters.category.options}
          />
        </div>
        <div>
          <DefaultSelectableInput
            type="radio"
            name={courseFilters.levels.name}
            label={courseFilters.levels.label}
            register={register}
            isColumn={isMobile ? true : false}
            options={courseFilters.levels.options}
          />
        </div>
      </div>
      <div className="text-start mt-3 d-flex justify-content-end align-items-center">
        <Formactions
          type="button"
          isPending={isPending}
          submitText="بستن"
          pendingText="بستن"
          className="add-update-close-btn btn-secondary ms-2"
          onClick={handleClose}
        />
        <Formactions
          type="submit"
          isPending={isPending}
          submitText={isEdit ? "ویرایش دوره " : "افزودن دوره"}
          pendingText={<Loader size="0.6px" color="#fff" />}
          className="add-update-submit-btn btn-primary ms-2"
        />
      </div>
    </form>
  );
};

export default CourseCategoryAddUpdate;
