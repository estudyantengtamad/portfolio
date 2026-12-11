import React, { useEffect } from "react";

export function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onDismiss();
    }, 2600);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div className="toast-box" role="status" aria-live="polite">
      <span className="toast-dot" aria-hidden="true"></span>
      <span>{toast.message}</span>
    </div>
  );
}
