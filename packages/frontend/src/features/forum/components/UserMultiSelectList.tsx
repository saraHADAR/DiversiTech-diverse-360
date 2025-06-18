import React, { useMemo, useState } from "react";
import { useGetAllUsersQuery } from "../../users/usersApi";

interface Props {
  selectedUsers: string[];
  onChange: (newUserIds: string[]) => void;
}

const UserMultiSelectList: React.FC<Props> = ({ selectedUsers, onChange }) => {
  const { data: allUsers = [], isLoading, error } = useGetAllUsersQuery();
  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
    return allUsers.filter((user) =>
      `${user.firstName} ${user.lastName}`.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, allUsers]);

  const handleToggle = (userId: string) => {
    if (selectedUsers.includes(userId)) {
      onChange(selectedUsers.filter((id) => id !== userId));
    } else {
      onChange([...selectedUsers, userId]);
    }
  };

  if (isLoading) return <p>טוען משתמשים...</p>;
  if (error) return <p>שגיאה בטעינת המשתמשים</p>;

  return (
    <div style={{ direction: "rtl" }}>
      <input
        type="text"
        placeholder="חיפוש משתמש..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "0.5rem",
          marginBottom: "0.5rem",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      <div
        style={{
          maxHeight: "300px",
          overflowY: "auto",
          border: "1px solid #ccc",
          borderRadius: "10px",
          padding: "0.5rem",
        }}
      >
        {filteredUsers.map((user) => (
          <label
            key={user.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.4rem 0.5rem",
              borderBottom: "1px solid #eee",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={selectedUsers.includes(user.id)}
              onChange={() => handleToggle(user.id)}
            />
            <div style={{ fontSize: "1rem" }}>
              {user.firstName} {user.lastName}
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default UserMultiSelectList;
