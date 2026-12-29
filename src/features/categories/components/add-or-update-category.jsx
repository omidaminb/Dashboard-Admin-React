// features/categories/components/add-or-update-category.jsx
import React from "react";
import { useActiveItem } from "../../../context/active-item-context/active-item-context";
import AddEditPanel from "../../../components/add-update/add-edit-pannel";
import CourseCategoryAddUpdate from "../../../components/add-update/course-category-add-update";

const AddOrUpdateCategory = ({ setShowAddCategory, isOpen }) => {
  const { clearItem } = useActiveItem();

  const onClose = () => {
    setShowAddCategory(false);
    clearItem();
  };

  return (
    <AddEditPanel isOpen={isOpen} onClose={onClose}>
      {({ selectedItem, isPending, mutateAsync, onClose }) => (
        <CourseCategoryAddUpdate
          selectedItem={selectedItem}
          isPending={isPending}
          mutateAsync={mutateAsync}
          onClose={onClose}
        />
      )}
    </AddEditPanel>
  );
};

export default AddOrUpdateCategory;
