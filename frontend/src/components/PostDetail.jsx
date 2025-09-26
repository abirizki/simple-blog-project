import React, { useEffect, useState } from "react";
import api from "../services/api";
import CommentBox from "./CommentBox";

export default function PostDetail({ post, onBack, refresh }) {
  const [comments, setComments] = useState([]);

  const load = async () => {
    const res = await api.get(`/comments/post/${post.id}`);
    setComments(res.data);
  };

  useEffect(() => {
    load();
  }, [post]);

  return (
    <div>
      <button onClick={onBack}>Back</button>
      <h3>{post.title}</h3>
      <p>{post.body}</p>

      <h4>Comments</h4>
      <div>
        {comments.map((c) => (
          <div key={c.id} style={{ borderBottom: "1px solid #eee", padding: 6 }}>
            <small>{new Date(c.created_at).toLocaleString()}</small>
            <p>{c.body}</p>
          </div>
        ))}
      </div>

      <CommentBox postId={post.id} onAdded={load} />
    </div>
  );
}
