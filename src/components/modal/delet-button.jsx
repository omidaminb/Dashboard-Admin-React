import React, { useEffect } from "react";
import { useActiveItemMutation } from "../../core/hooks/useService";
import { useActiveItem } from "../../context/active-item-context/active-item-context";
import Loader from "../skeleton-loading/loader";

const ActionButton = ({
  label,
  isPendingLabe = <Loader size="0.5px" color="#fff" />,
  setCurrentPage,
  setShowDeleteModal,
  setDeletePending,
}) => {
  const { selectedItem } = useActiveItem(); // گرفتن اطلاعات کورس برای ادیت

  const { mutate: deleteSelectedCourse, isPending } = useActiveItemMutation({
    onSuccess: () => {
      setCurrentPage();
      setDeletePending(false);
      setShowDeleteModal(false);
    },
    onError: () => {
      setDeletePending(false);
      setShowDeleteModal(false);
    },
  });

  // محض احتیاط ججهت set کردن درست
  useEffect(() => {
    setDeletePending(isPending);
  }, [isPending]);

  //delete course
  const handleDeleteCategory = () => {
    deleteSelectedCourse(selectedItem?.data.id);
  };

  return (
    <button
      onClick={handleDeleteCategory}
      disabled={isPending}
      type="button"
      className="btn btn-primary fw-bold d-flex justify-content-center align-items-center modal-action-btn"
    >
      {isPending ? isPendingLabe : label}
    </button>
  );
};

export default ActionButton;
