import { useEffect } from "react";

export default function Toast({ message, type, onClose }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className={`toast toast-${type}`}>
      <span>{type === "success" ? "✅" : "❌"} {message}</span>
      <button className="toast-close" onClick={onClose}>×</button>
    </div>
  );
}
