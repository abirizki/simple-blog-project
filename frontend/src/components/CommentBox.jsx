import React, { useState } from "react";
import api from "../services/api";

export default function CommentBox({ postId, onAdded }) {
  const [text, setText] = useState("");

  const submit = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Login to comment");
    try {
      await api.post(`/comments/post/${postId}`, { body: text }, { headers: { Authorization: `Bearer ${token}` } });
      setText("");
      onAdded();
    } catch (err) {
      alert("Comment failed");
    }
  };

  return (
    <div style={{ marginTop: 12 }}>
      <textarea value={text} onChange={(e) => setText(e.target.value)} style={{ width: "100%", height: 80 }} />
      <button onClick={submit}>Send Comment</button>
    </div>
  );
}
