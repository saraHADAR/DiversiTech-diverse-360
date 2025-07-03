import React, { useEffect, useState } from "react";
import {
  Table, TableHead, TableBody, TableRow, TableCell,
  Button, IconButton, Typography, Box, Modal, Alert
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddUserModal from "./AddUserModal";
import ImportCsvButton from "./ImportCsvButton";
import jsPDF from "jspdf";

import { User } from "../usersTypes";

const styleModal = {
  position: 'absolute' as const,
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  p: 4,
  boxShadow: 24,
  borderRadius: 2,
};

interface ApiResponse {
  success: boolean;
  message?: string;
  data?: any;
  error?: string;
}

export default function UsersList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);

  // הצגת הודעת הצלחה זמנית
  const showSuccessMessage = (message: string) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  // Fetch users
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/users");
      const result: ApiResponse = await response.json();
      
      if (result.success) {
        setUsers(result.data || []);
      } else {
        setError(result.message || "שגיאה בטעינת המשתמשים");
      }
    } catch (err) {
      setError("שגיאה בחיבור לשרת");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // הוספה או עריכה
  const onSaveUser = async (user: Partial<User>) => {
    setError(null);
    
    const payload = {
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      ...(user.password && { password: user.password }),
    };

    try {
      let response;
      
      if (user.id) {
        // עדכון משתמש קיים
        response = await fetch(`/api/users/${user.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        // יצירת משתמש חדש
        response = await fetch(`/api/users/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      const result: ApiResponse = await response.json();
      
      if (result.success) {
        setModalOpen(false);
        setEditUser(null);
        await fetchUsers();
        showSuccessMessage(result.message || "המשתמש נשמר בהצלחה");
      } else {
        setError(result.message || "שגיאה בשמירת המשתמש");
      }
    } catch (err) {
      setError("שגיאה בחיבור לשרת");
    }
  };

  // מחיקה
  const onDeleteUser = async (id: string) => {
    if (!window.confirm("אתה בטוח שברצונך למחוק את המשתמש?")) return;
    
    setError(null);
    
    try {
      const response = await fetch(`/api/users/${id}`, { method: "DELETE" });
      const result: ApiResponse = await response.json();
      
      if (result.success) {
        await fetchUsers();
        showSuccessMessage(result.message || "המשתמש נמחק בהצלחה");
      } else {
        setError(result.message || "שגיאה במחיקת המשתמש");
      }
    } catch (err) {
      setError("שגיאה בחיבור לשרת");
    }
  };

  // ייצוא PDF
  const onExportPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("רשימת משתמשים", 14, 22);
    doc.setFontSize(11);
    const rows = users.map(u => [
      u.first_name, u.last_name, u.email, u.phone, u.role
    ]);
    (doc as any).autoTable({
      head: [["שם פרטי", "שם משפחה", "אימייל", "טלפון", "תפקיד"]],
      body: rows,
      startY: 30,
    });
    doc.save("users.pdf");
  };

  // ייבוא CSV
  const onAddUsersFromCsv = async (newUsers: User[]) => {
    setError(null);
    
    try {
      const promises = newUsers.map(user => 
        fetch("/api/users/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            password: user.password || "TempPass123!", // סיסמה זמנית
          }),
        })
      );

      const responses = await Promise.all(promises);
      const results = await Promise.all(responses.map(r => r.json()));
      
      const failed = results.filter(r => !r.success);
      
      if (failed.length > 0) {
        setError(`נכשלו ${failed.length} משתמשים: ${failed.map(f => f.message).join(', ')}`);
      } else {
        showSuccessMessage(`${newUsers.length} משתמשים נוספו בהצלחה`);
      }
      
      await fetchUsers();
    } catch (err) {
      setError("שגיאה בהוספת משתמשים מה-CSV");
    }
  };

  return (
    <Box p={2}>
      <Typography variant="h4" mb={2}>רשימת משתמשים</Typography>

      {/* הודעות */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}
      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccessMessage(null)}>
          {successMessage}
        </Alert>
      )}

      <Box mb={2} display="flex" gap={2}>
        <Button 
          variant="contained" 
          onClick={() => { setEditUser(null); setModalOpen(true); }}
        >
          הוסף משתמש חדש
        </Button>
        <ImportCsvButton onUsersAdded={onAddUsersFromCsv} />
        <Button variant="outlined" onClick={onExportPdf}>
          ייצא PDF
        </Button>
      </Box>

      {loading && <Typography>טוען משתמשים...</Typography>}

      {!loading && (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>שם פרטי</TableCell>
              <TableCell>שם משפחה</TableCell>
              <TableCell>אימייל</TableCell>
              <TableCell>טלפון</TableCell>
              <TableCell>תפקיד</TableCell>
              <TableCell>תאריך יצירה</TableCell>
              <TableCell>פעולות</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map(user => (
              <TableRow key={user.id}>
                <TableCell>{user.first_name}</TableCell>
                <TableCell>{user.last_name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.phone}</TableCell>
                <TableCell>{user.role === 'manager' ? 'מנהל' : 'סטודנט'}</TableCell>
                <TableCell>
                  {new Date(user.created_at).toLocaleDateString('he-IL')}
                </TableCell>
                <TableCell>
                  <IconButton 
                    onClick={() => { setEditUser(user); setModalOpen(true); }}
                    color="primary"
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton 
                    onClick={() => onDeleteUser(user.id)} 
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {!loading && users.length === 0 && (
        <Typography variant="body1" sx={{ mt: 2, textAlign: 'center' }}>
          אין משתמשים במערכת
        </Typography>
      )}

      <Modal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditUser(null); }}
      >
        <Box sx={styleModal}>
          <AddUserModal
            initialData={editUser}
            onSave={onSaveUser}
            onCancel={() => { setModalOpen(false); setEditUser(null); }}
          />
        </Box>
      </Modal>
    </Box>
  );
}