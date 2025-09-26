import React, { useState, useEffect } from "react";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import Navbar from "./components/Navbar";
import api from "./services/api";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [selected, setSelected] = useState(null);

  const loadPosts = async () => {
    const res = await api.get("/posts");
    setPosts(res.data);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
      <Navbar onLogin={() => loadPosts()} />
      <h2>Simple Blog</h2>
      {!selected ? (
        <PostList posts={posts} onSelect={(p) => setSelected(p)} />
      ) : (
        <PostDetail post={selected} onBack={() => setSelected(null)} refresh={loadPosts} />
      )}
    </div>
  );
}
