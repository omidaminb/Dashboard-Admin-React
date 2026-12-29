import React from "react";
import { createPortal } from "react-dom";
import { useActiveItem } from "../../context/active-item-context/active-item-context";

const Modal = ({ isOpen, open, title, body, children, isActionPending }) => {
  const { clearItem } = useActiveItem();

  const handleCancel = () => {
    open(false);
    clearItem();
  };

  return (
    <>
      {isOpen &&
        createPortal(
          <div
            className="modal"
            style={{ display: "block" }}
            onClick={!isActionPending ? handleCancel : undefined}
          >
            <div
              className="modal-dialog modal-dialog-centered"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title fw-bolder">{title}</h5>
                  <button
                    type="button"
                    className="btn-close m-0"
                    disabled={isActionPending}
                    onClick={!isActionPending ? handleCancel : undefined}
                  ></button>
                </div>
                <div className="modal-body ">
                  <p className="mb-0">{body}</p>
                </div>
                <div className="modal-footer">{children}</div>
              </div>
            </div>
          </div>,
          document.getElementById("modal"),
        )}
    </>
  );
};

export default Modal;
