import React, { useEffect, useState, useCallback } from "react";
import {
  Box,
  Button,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Modal,
  Alert,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddUserModal from "./AddUserModal";
import ImportCsvButton from "./ImportCsvButton";
import ExportCsvButton from "./ExportCsvButton";

import { User } from "../usersTypes";

const styleModal = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  p: 4,
  boxShadow: 24,
  borderRadius: 2,
};

export default function UsersList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);

  // מנגנון הצגת הודעות הצלחה ושגיאה למטה (מחיקת הודעה אחרי 3 שניות)
  const showMessage = (msg: string, type: "success" | "error") => {
    if (type === "success") setSuccess(msg);
    else setError(msg);
    setTimeout(() => {
      setSuccess(null);
      setError(null);
    }, 3000);
  };

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/users");
      const data = await res.json();
      if (data.success) setUsers(data.data);
      else showMessage(data.message || "שגיאה בטעינה", "error");
    } catch {
      showMessage("שגיאה בחיבור לשרת", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const onSaveUser = async (user: Partial<User>) => {
    try {
      const res = await fetch(
        `/api/users${user.id ? `/${user.id}` : "/register"}`,
        {
          method: user.id ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(user),
        }
      );
      const data = await res.json();
      if (data.success) {
        fetchUsers();
        setModalOpen(false);
        showMessage(data.message || "נשמר בהצלחה", "success");
      } else showMessage(data.message || "שגיאה", "error");
    } catch {
      showMessage("שגיאה בחיבור לשרת", "error");
    }
  };

  const onDelete = async (id: string) => {
    if (!window.confirm("בטוח למחוק?")) return;
    try {
      const res = await fetch(`/api/users/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        fetchUsers();
        showMessage("נמחק בהצלחה", "success");
      } else showMessage(data.message || "שגיאה במחיקה", "error");
    } catch {
      showMessage("שגיאה בחיבור לשרת", "error");
    }
  };

  return (
    <Box p={2}>
      {/* הודעות הצלחה ושגיאה למטה */}
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}

      {/* כפתורי פעולה */}
      <Box display="flex" gap={2} mb={2} alignItems="center" flexDirection="column">
        <Box display="flex" gap={2} width="100%" maxWidth={600} justifyContent="flex-start" flexWrap="wrap">
          <Button
            variant="contained"
            onClick={() => {
              setEditUser(null);
              setModalOpen(true);
            }}
          >
            הוסף משתמש
          </Button>
          <ExportCsvButton users={users} />
          <ImportCsvButton onUsersAdded={fetchUsers} />
          
        </Box>
      </Box>

      {loading ? (
        <Typography>טוען...</Typography>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>שם פרטי</TableCell>
              <TableCell>שם משפחה</TableCell>
              <TableCell>אימייל</TableCell>
              <TableCell>טלפון</TableCell>
              <TableCell>תפקיד</TableCell>
              <TableCell>פעולות</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.first_name}</TableCell>
                <TableCell>{user.last_name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.phone}</TableCell>
                <TableCell>{user.role === "manager" ? "מנהל" : "סטודנט"}</TableCell>
                <TableCell>
                  <IconButton
                    onClick={() => {
                      setEditUser(user);
                      setModalOpen(true);
                    }}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => onDelete(user.id)}>
                    <DeleteIcon color="error" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <Box sx={styleModal}>
          <AddUserModal
            initialData={editUser}
            onSave={onSaveUser}
            onCancel={() => setModalOpen(false)}
          />
        </Box>
      </Modal>
    </Box>
  );
}
