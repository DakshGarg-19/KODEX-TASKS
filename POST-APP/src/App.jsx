import { useState, useEffect } from "react";
import "./App.css";
import { Form } from "./components/Form";
import { Post } from "./components/Post";

function App() {
  const [posts, setPosts] = useState(() => {
    const stored = localStorage.getItem("posts");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
    console.log(posts);
  }, [posts]);

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <h1 className="my-2 text-center text-3xl font-bold tracking-wider text-white">
        Post App
      </h1>

      <Form setPosts={setPosts} />

      {posts.map((post) => (
        <Post key={post.id} post={post} setPosts={setPosts} />
      ))}
    </div>
  );
}

export default App;
