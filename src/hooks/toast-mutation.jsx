import { useRef, useEffect, useCallback } from "react";
import { toast } from "react-toastify";

const useToastMutation = ({
  pendingText = "در حال انجام عملیات...",
  successText = "عملیات با موفقیت انجام شد",
  customOptions = {},
}) => {
  const toastIdRef = useRef(null);

  const showPending = useCallback(() => {
    toastIdRef.current = toast.loading(pendingText, {
      position: "bottom-left",
      autoClose: false,
      className: "custom-toast",
      style: {
        fontWeight: "bold",
        borderRadius: "8px",
        background: "#6c757d",
        color: "black",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
        padding: "5px",
        maxWidth: "280px",
        marginBottom: "20px",
        marginLeft: "0",
        marginRight: "auto",
      },
      ...customOptions,
    });
  }, [pendingText, customOptions]);

  const showSuccess = useCallback(() => {
    if (toastIdRef.current) {
      toast.update(toastIdRef.current, {
        render: successText,
        type: "success",
        isLoading: false,
        autoClose: 1500,
        className: "custom-toast",
        style: {
          fontWeight: "bold",
          borderRadius: "8px",
          background: "#6c757d",
          color: "black",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
          padding: "5px",
          maxWidth: "280px",
          marginBottom: "20px",
          marginLeft: "0",
          marginRight: "auto",
        },
        ...customOptions,
      });
      toastIdRef.current = null;
    }
  }, [successText, customOptions]);

  const showError = useCallback(
    (message = " خطا در انجام عملیات") => {
      if (toastIdRef.current) {
        toast.update(toastIdRef.current, {
          render: message,
          type: "error",
          isLoading: false,
          autoClose: 2500,
          className: "custom-toast",
          style: {
            fontWeight: "bold",
            borderRadius: "8px",
            background: "#a1a6aa",
            color: "black",
            boxShadow: "4px 4px 12px rgba(0, 0, 0, 0.25)",
            padding: "5px",
            maxWidth: "290px",
            marginBottom: "20px",
            marginLeft: "5px",
            marginRight: "auto",
          },
          ...customOptions,
        });
        toastIdRef.current = null;
      }
    },
    [customOptions],
  );

  const dismissToast = useCallback(() => {
    if (toastIdRef.current) {
      toast.dismiss(toastIdRef.current);
      toastIdRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      dismissToast();
    };
  }, [dismissToast]);

  return {
    showPending,
    showSuccess,
    showError,
    dismissToast,
  };
};

export default useToastMutation;
