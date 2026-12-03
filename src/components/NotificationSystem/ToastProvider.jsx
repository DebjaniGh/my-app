import { ToastContext } from "./ToastContext";
import { useState } from "react";
import "./Toast.css";

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  function removeToast(id) {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }

  function addToast(msg, type = "info", duration = 300) {
    const toastId = Date.now();

    setToasts((prev) => [...prev, { id: toastId, msg: msg, type: type }]);

    setTimeout(() => {
      removeToast(toastId);
    }, duration);
  }

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div className={`toast toast-${toast.type}`} key={toast.id}>
            <p>{toast.msg}</p>
            <button
              onClick={() => removeToast(toast.id)}
              className="close-toast"
            >
              x
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
