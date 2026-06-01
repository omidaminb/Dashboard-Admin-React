import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useCustomMutation } from "../../../core/hooks/useService";
import { addCourse, updateCourse } from "../../../core/serviceApi";
import placeholder from "@assets/images/placeholder.png";
import { useQueryClient } from "@tanstack/react-query";
import useToastMutation from "../../../hooks/toast-mutation";
import { useSelectedItem } from "../../../context/Selected-Item-Context/selected-item-context";
import { toastMessages } from "../../../helper/toastMessages";
import { BiColor } from "react-icons/bi";

const AddOrUpdateCategory = ({
  setShowAddCategory,
  mode = "add",
  entityType = "course",
}) => {
  const { selectedItem, setSelectedItem } = useSelectedItem(); //گرفتم ایتم سلکت شده رد صورت ادیت
  const queryClient = useQueryClient();
  const selectedCourse = selectedItem?.course;

  const { showPending, showSuccess, showError } = useToastMutation({
    pendingText: toastMessages[entityType][mode].pending,
    successText: toastMessages[entityType][mode].success,
  });

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, dirtyFields },
  } = useForm();

  useEffect(() => {
    if (selectedCourse) {
      setValue("title", selectedCourse.title);
      setValue("id", selectedCourse.id);
    } else if (dirtyFields.title && !selectedCourse) {
      setValue("title", "");
    }
  }, [selectedCourse, dirtyFields.title]);

  const newCourse = {
    title: "",
    level: 1,
    description: "توضیحاتی وارد نشده است ...",
    duration: "تشکیل نشده",
    chaptersCount: 0,
    topicsCount: 0,
    reviewsCount: 0,
    averageRating: 0,
    popularity: 0,
    image: placeholder,
    category: "frontend",
  };

  const { mutate: addNewCourse } = useCustomMutation(addCourse, {
    onMutate: () => {
      showPending();
    },
    onSuccess: () => {
      showSuccess();
      setShowAddCategory(false);
      queryClient.invalidateQueries({ queryKey: ["courses"] });
    },
    onError: (error) => {
      if (error?.status === 400 || error?.status === 404) {
        showError(error?.message);
      } else {
        showError("خطایی رخ داده است");
      }
    },
  });
  const { mutate: updateNewCourse } = useCustomMutation(updateCourse, {
    onMutate: () => {
      showPending();
    },
    onSuccess: () => {
      showSuccess();
      setValue("title", "");
      setSelectedItem({ course: null, user: null });
      setShowAddCategory(false);
      queryClient.invalidateQueries({ queryKey: ["courses"] });
    },
    onError: (error) => {
      if (error?.status === 400) {
        showError(error?.message || "خطای ۴۰۰");
      } else {
        showError("خطایی رخ داده است");
      }
    },
  });

  const onSubmit = (data) => {
    const { title } = data;
    const newData = { ...newCourse, title };
    if (selectedCourse) {
      updateNewCourse({ id: selectedCourse.id, ...data });
    } else {
      addNewCourse(newData);
    }
  };

  const onClose = () => {
    setShowAddCategory(false);
    setSelectedItem({ course: null, user: null });
    setValue("title", "");
  };

  return (
    <div className="card add-card" style={{}}>
      <div className="card-body add-close-parrent">
        <form className="mb-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="form-label">نام</label>
            <input
              className={`form-control form-control-lg ${errors.title && "is-invalid"}`}
              {...register("title", {
                required: true,
              })}
            />
            {errors.title && errors.title.type === "required" && (
              <p className="text-danger small fw-fw-bolder mt-1">
                نام الزامی است
              </p>
            )}
          </div>
          <div className="text-start mt-3">
            <button
              type="button"
              className="add-update-close-btn btn btn-lg btn-secondary ms-2"
              onClick={onClose}
            >
              بستن
            </button>
            <button
              type="submit"
              className="add-update-submit-btn btn btn-lg btn-primary ms-2"
            >
              ثبت تغییرات
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddOrUpdateCategory;
