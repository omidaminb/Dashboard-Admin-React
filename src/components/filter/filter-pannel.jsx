// components/panel/filter-panel.jsx
import { createPortal } from "react-dom";
import { useEffect } from "react";
import useMediaQuery from "../../hooks/use-media-query";

const FilterPanel = ({ isOpen, onClose, children }) => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  useEffect(() => {
    if (isMobile) {
      document.body.style.overflow = isOpen ? "hidden" : "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, isMobile]);

  if (isMobile) {
    return createPortal(
      <>
        {/* Backdrop */}
        <div
          className="filter-modal-wrapper"
          onClick={onClose}
          style={{
            opacity: isOpen ? 1 : 0,
            pointerEvents: isOpen ? "all" : "none",
          }}
        />
        {/* Bottom Sheet */}
        <div
          className="filter-modal"
          style={{
            transform: isOpen ? "translateY(0)" : "translateY(100%)",
          }}
        >
          <p className="mb-13">فیلترها</p>
          <div className="mb-4">{children({ onClose })}</div>
        </div>
      </>,
      document.getElementById("modal"),
    );
  }

  return (
    <div
      className={`card add-card add-panel ${isOpen ? "pannel-open" : "pannel-close"}`}
    >
      <div
        className="card-body add-close-parrent"
        style={{ borderRadius: "0 0 16px 16px", overflow: "hidden" }}
      >
        {children({ onClose })}
      </div>
    </div>
  );
};

export default FilterPanel;
