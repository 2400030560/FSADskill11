import React, { useEffect, useState } from "react";
import usersData from "../data/users.json";

function LocalUserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers(usersData);
  }, []);

  return (
    <div>
      <h2>Local Users</h2>
      {users.map((user) => (
        <div key={user.id}>
          <p>{user.name} | {user.email} | {user.phone}</p>
        </div>
      ))}
    </div>
  );
}

export default LocalUserList;