import React, { useState } from "react";
import LocalUserList from "./LocalUserList";
import APIUserList from "./APIUserList";
import PostList from "./PostList";

function Dashboard() {
  const [page, setPage] = useState("local"); // default page

  return (
    <div className="container">
      <h1>Dashboard</h1>

      {/* Navigation Buttons */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setPage("local")}>Local Users</button>
        <button onClick={() => setPage("api")}>API Users</button>
        <button onClick={() => setPage("posts")}>Posts</button>
      </div>

      {/* Content Section */}
      <div>
        {page === "local" && <LocalUserList />}
        {page === "api" && <APIUserList />}
        {page === "posts" && <PostList />}
      </div>
    </div>
  );
}

export default Dashboard;