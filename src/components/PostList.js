import React, { useEffect, useState } from "react";
import axios from "axios";

function PostList() {
  const [posts, setPosts] = useState([]);
  const [userId, setUserId] = useState("");

  const fetchPosts = () => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const filteredPosts =
    userId !== ""
      ? posts.filter((post) => post.userId === Number(userId))
      : posts;

  return (
    <div className="container">
      <h2>Posts</h2>

      <label>Select User: </label>
      <select onChange={(e) => setUserId(e.target.value)}>
        <option value="">All Users</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>
      </select>

      <br /><br />

      <button onClick={fetchPosts}>Refresh</button>

      {filteredPosts.slice(0, 5).map((post) => (
        <div className="card" key={post.id}>
          <h4>{post.title}</h4>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default PostList;