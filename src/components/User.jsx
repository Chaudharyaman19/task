import { useState, useEffect } from "react";
import axios from "axios";

function User() {
  const [users, setUsers] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      setUsers(res.data);
    };
    fetchUsers();
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    const fetchUser = async () => {
      const res = await axios.get(
        `https://jsonplaceholder.typicode.com/users/${selectedId}`
      );
      setSelectedUser(res.data);
    };

    fetchUser();
  }, [selectedId]);

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <div style={{ width: "50%" }}>
        <h3>User List</h3>
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name (click)</th>
              <th>Username</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>

                <td
                  style={{ color: "blue", cursor: "pointer" }}
                  onClick={() => setSelectedId(user.id)}
                >
                  {user.name}
                </td>

                <td>{user.username}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ width: "50%" }}>
        <h3>User Details</h3>

        {!selectedUser ? (
          <p>Click on a name to see details</p>
        ) : (
          <>
            <p>
              <b>Name:</b> {selectedUser.name}
            </p>
            <p>
              <b>Email:</b> {selectedUser.email}
            </p>
            <p>
              <b>Phone:</b> {selectedUser.phone}
            </p>
            <p>
              <b>City:</b> {selectedUser.address.city}
            </p>
            <p>
              <b>Company:</b> {selectedUser.company.name}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default User;
