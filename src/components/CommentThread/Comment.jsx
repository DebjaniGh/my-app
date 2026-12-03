import { useState } from "react";
import { CommentForm } from "./CommentForm";

export function Comment({ comment, onReply }) {
  const [isReplying, setIsReplying] = useState(false);

  function handleSubmit(txt) {
    onReply(comment.id, txt);
    setIsReplying(false);
  }

  return (
    <div className="comment">
      <p>
        <b>{comment.author}</b>
      </p>
      <p>{comment.text}</p>

      <button type="button" onClick={() => setIsReplying(true)}>
        Reply
      </button>

      {isReplying && (
        <CommentForm
          onSubmit={handleSubmit}
          onCancel={() => setIsReplying(false)}
        />
      )}

      {comment.replies.length > 0 && (
        <div className="replies">
          {comment.replies.map((reply) => (
            <Comment key={reply.id} comment={reply} onReply={onReply} />
          ))}
        </div>
      )}
    </div>
  );
}
