// hooks/usePanelManager.js
import { useState, useEffect } from "react";
import { useActiveItem } from "../../context/active-item-context/active-item-context";

const usePanelManager = ({
  hasFilter = true,
  hasAddEdit = true,
  hasDelete = true,
  itemType = "course",
} = {}) => {
  const { selectItem, clearItem, selectedItem } = useActiveItem();
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    if (selectedItem?.action === "delete") {
      setShowDeleteModal(true);
    }
  }, [selectedItem]);

  const handleAddToggle = () => {
    if (!showAddPanel) {
      selectItem(itemType, "add");
    } else {
      clearItem();
    }
    if (hasFilter && showFilterPanel) setShowFilterPanel(false);
    setShowAddPanel((prev) => !prev);
  };

  const handleEditToggle = (category) => {
    if (hasFilter && showFilterPanel) setShowFilterPanel(false);
    clearItem();
    setShowAddPanel(true);
    selectItem(itemType, "edit", category);
  };

  const handleDeleteToggle = (category) => {
    selectItem(itemType, "delete", category);
  };

  const handleFilterToggle = () => {
    if (hasAddEdit && showAddPanel) setShowAddPanel(false);
    setShowFilterPanel((prev) => !prev);
  };

  return {
    ...(hasAddEdit && {
      showAddPanel,
      setShowAddPanel,
      handleAddToggle,
      handleEditToggle,
    }),
    ...(hasFilter && {
      showFilterPanel,
      setShowFilterPanel,
      handleFilterToggle,
    }),
    ...(hasDelete && {
      showDeleteModal,
      setShowDeleteModal,
      handleDeleteToggle,
    }),
  };
};

export default usePanelManager;
