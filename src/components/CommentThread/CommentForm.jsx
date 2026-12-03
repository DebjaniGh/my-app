import { useState } from "react";

export function CommentForm({ onSubmit, onCancel }) {
  const [txt, setTxt] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!txt.trim()) return;
    setTxt("");
    onSubmit(txt.trim());
  }

  return (
    <form onSubmit={handleSubmit}>
      <input autoFocus value={txt} onChange={(e) => setTxt(e.target.value)} />
      <button type="submit" onClick={handleSubmit}>
        Post
      </button>
      {onCancel && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}
