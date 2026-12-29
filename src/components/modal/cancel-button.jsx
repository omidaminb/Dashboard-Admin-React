import React from "react";
import { useActiveItem } from "../../context/active-item-context/active-item-context";

const CancelButton = ({ label, isActionPending, setShowDeleteModal }) => {
  const { clearItem } = useActiveItem();
  const handleCancel = () => {
    setShowDeleteModal(false);
    clearItem();
  };
  return (
    <button
      onClick={handleCancel}
      type="button"
      disabled={isActionPending}
      className="btn btn-secondary fw-bold"
    >
      {label}
    </button>
  );
};

export default CancelButton;
