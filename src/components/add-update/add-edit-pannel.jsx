import React, { useEffect, useRef } from "react";
import { useActiveItemMutation } from "../../core/hooks/useService";
import { useActiveItem } from "../../context/active-item-context/active-item-context";
import useMediaQuery from "../../hooks/use-media-query";
import { createPortal } from "react-dom";

const AddEditPanel = ({ isOpen, onClose, children }) => {
  const { selectedItem } = useActiveItem();
  const panelRef = useRef(null);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const { mutateAsync, isPending } = useActiveItemMutation();

  useEffect(() => {
    if (isMobile) {
      document.body.style.overflow = isOpen ? "hidden" : "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, isMobile]);

  useEffect(() => {
    if (selectedItem?.action === "edit") {
      setTimeout(() => {
        const el = panelRef.current;
        if (el) {
          window.scrollTo({ top: 0, behavior: "smooth" });
          el.querySelector("input")?.focus();
        }
      }, 0);
    }
  }, [selectedItem?.data]);

  const renderContent = () =>
    children({ selectedItem, isPending, mutateAsync, onClose });

  if (isMobile) {
    return createPortal(
      <>
        <div
          className="showAdd-modal-wrapper"
          onClick={onClose}
          style={{
            opacity: isOpen ? 1 : 0,
            pointerEvents: isOpen ? "all" : "none",
          }}
        />
        <div
          className="showAdd-modal"
          style={{ transform: isOpen ? "translateY(0)" : "translateY(100%)" }}
        >
          <div className="d-flex justify-content-between align-items-center mb-3">
            <p
              className="mb-0"
              style={{
                color: "#6c757d",
                textAlign: "center",
                fontWeight: "800",
              }}
            >
              افزودن دوره
            </p>
            <button className="btn-close" onClick={onClose} />
          </div>
          {renderContent()}
        </div>
      </>,
      document.getElementById("modal"),
    );
  }

  return (
    <div
      className={`card add-card add-panel ${isOpen ? "pannel-open" : "pannel-close"}`}
      style={{ borderRadius: "0 0 16px 16px", overflow: "hidden" }}
      ref={panelRef}
    >
      <div className="card-body add-close-parrent">{renderContent()}</div>
    </div>
  );
};

export default AddEditPanel;
