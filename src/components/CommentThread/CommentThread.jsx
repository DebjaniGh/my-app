import "./Comment.css";
import { useState } from "react";
import { Comment } from "./Comment";
import { CommentForm } from "./CommentForm";

const initialComments = [
  {
    id: "1",
    author: "Asha",
    text: "Great post!",
    replies: [
      {
        id: "2",
        author: "Ravi",
        text: "Agreed.",
        replies: [{ id: "4", author: "Asha", text: "Thanks!", replies: [] }],
      },
      { id: "3", author: "Meera", text: "Nice.", replies: [] },
    ],
  },
  { id: "5", author: "Karan", text: "Interesting.", replies: [] },
];

function addReply(comments, parentId, newComment) {
  return comments.map((comment) =>
    comment.id === parentId
      ? { ...comment, replies: [...comment.replies, newComment] }
      : {
          ...comment,
          replies: addReply(comment.replies, parentId, newComment),
        },
  );
}

function makeNewComment(txt) {
  const newComment = {
    id: crypto.randomUUID(),
    author: "You",
    text: txt,
    replies: [],
  };
  return newComment;
}

export function CommentThread() {
  const [comments, setComments] = useState(initialComments);

  function handleReply(parentId, text) {
    setComments((prev) => addReply(prev, parentId, makeNewComment(text)));
  }

  function handleAdd(text) {
    setComments((prev) => [...prev, makeNewComment(text)]);
  }

  return (
    <div>
      <CommentForm onSubmit={handleAdd} />
      {comments.map((comment) => (
        <Comment key={comment.id} comment={comment} onReply={handleReply} />
      ))}
    </div>
  );
}
