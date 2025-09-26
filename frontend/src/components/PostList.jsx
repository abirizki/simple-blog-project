import React, { useState } from "react";
import api from "../services/api";

export default function PostList({ posts, onSelect }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const create = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Login first");
      await api.post("/posts", { title, body }, { headers: { Authorization: `Bearer ${token}` } });
      setTitle("");
      setBody("");
      window.location.reload();
    } catch (err) {
      alert("Create failed");
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <h3>Create new post</h3>
        <input placeholder="title" value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: "100%" }} />
        <textarea placeholder="body" value={body} onChange={(e) => setBody(e.target.value)} style={{ width: "100%", height: 80 }} />
        <button onClick={create}>Create</button>
      </div>

      <div>
        <h3>Posts</h3>
        {posts.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", padding: 8, marginBottom: 8 }}>
            <h4 style={{ cursor: "pointer" }} onClick={() => onSelect(p)}>{p.title}</h4>
            <p>{p.body.substring(0, 120)}...</p>
          </div>
        ))}
      </div>
    </div>
  );
}
