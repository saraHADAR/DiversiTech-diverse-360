import React, { useState } from 'react';
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  Button, IconButton, Typography, Box, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ImportCSVButton from './ImportCSVButton'; // הקומפוננטה שהכנו לייבוא CSV

type Role = 'student' | 'manager';

export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  role: Role;
  created_at: string;
  password: string;
}

type UserInput = Omit<User, 'id' | 'created_at'>;

const emptyUserInput: UserInput = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  role: 'student',
  password: '',
};

const UsersList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formValues, setFormValues] = useState<UserInput>(emptyUserInput);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof UserInput, string>>>({});

  // עוזר לייצר id ותאריך יצירה
  const generateId = () => Math.random().toString(36).substring(2, 9);
  const getNowISOString = () => new Date().toISOString();

  // ולידציה פשוטה
  const validate = (values: UserInput) => {
    const errors: Partial<Record<keyof UserInput, string>> = {};

    if (!values.first_name.trim()) errors.first_name = 'שדה חובה';
    if (!values.last_name.trim()) errors.last_name = 'שדה חובה';

    if (!values.email.trim()) errors.email = 'שדה חובה';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      errors.email = 'כתובת מייל לא תקינה';
    else if (users.some(u => u.email === values.email && (!editingUser || u.id !== editingUser.id)))
      errors.email = 'כתובת מייל קיימת';

    if (!values.password.trim()) errors.password = 'שדה חובה';
    else {
      // בדיקת סיסמה - אות גדולה, קטנה, מספר ותו מיוחד
      if (!/[A-Z]/.test(values.password)) errors.password = 'חייב להכיל לפחות אות גדולה';
      if (!/[a-z]/.test(values.password)) errors.password = 'חייב להכיל לפחות אות קטנה';
      if (!/[0-9]/.test(values.password)) errors.password = 'חייב להכיל לפחות ספרה';
      if (!/[^A-Za-z0-9]/.test(values.password)) errors.password = 'חייב להכיל לפחות תו מיוחד';
    }

    if (!values.phone.trim()) errors.phone = 'שדה חובה';
    else if (!/^\+?\d{7,15}$/.test(values.phone))
      errors.phone = 'מספר טלפון לא תקין (לפחות 7 ספרות, אפשר סימן + בתחילה)';

    return errors;
  };

  const openAddModal = () => {
    setEditingUser(null);
    setFormValues(emptyUserInput);
    setFormErrors({});
    setModalOpen(true);
  };

  const openEditModal = (user: User) => {
    setEditingUser(user);
    setFormValues({
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      password: user.password,
    });
    setFormErrors({});
    setModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('אתה בטוח שברצונך למחוק את המשתמש?')) {
      setUsers(prev => prev.filter(u => u.id !== id));
    }
  };

  const handleChange = (field: keyof UserInput, value: string) => {
    setFormValues(prev => ({ ...prev, [field]: value }));
    setFormErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = () => {
    const errors = validate(formValues);
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    if (editingUser) {
      // עדכון משתמש קיים
      setUsers(prev =>
        prev.map(u =>
          u.id === editingUser.id
            ? { ...u, ...formValues }
            : u
        )
      );
    } else {
      // הוספת משתמש חדש
      const newUser: User = {
        id: generateId(),
        created_at: getNowISOString(),
        ...formValues,
      };
      setUsers(prev => [...prev, newUser]);
    }

    setModalOpen(false);
  };

  // פונקציה לייבוא משתמשים מקובץ CSV
  const handleImportUsers = (importedUsers: Omit<User, 'id' | 'created_at'>[]) => {
    // הוספה עם id וcreated_at
    const newUsers = importedUsers.map(u => ({
      id: generateId(),
      created_at: getNowISOString(),
      ...u,
    }));

    // סינון מיילים שכבר קיימים במערכת (כדי למנוע כפילויות)
    const filteredNewUsers = newUsers.filter(nu =>
      !users.some(existing => existing.email === nu.email)
    );

    setUsers(prev => [...prev, ...filteredNewUsers]);
  };

  return (
    <Box sx={{ maxWidth: 900, margin: 'auto', padding: 3, bgcolor: '#f9f9f9', borderRadius: 2, boxShadow: 3 }}>
      <Typography variant="h4" mb={2} textAlign="center" color="primary">
        ניהול משתמשים
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Button variant="contained" color="primary" onClick={openAddModal}>
          הוספת משתמש
        </Button>

        <ImportCSVButton onImport={handleImportUsers} />
      </Box>

      <Table sx={{ bgcolor: 'white', borderRadius: 1, boxShadow: 1 }}>
        <TableHead>
          <TableRow>
            <TableCell>שם פרטי</TableCell>
            <TableCell>שם משפחה</TableCell>
            <TableCell>אימייל</TableCell>
            <TableCell>טלפון</TableCell>
            <TableCell>תפקיד</TableCell>
            <TableCell align="center">פעולות</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                לא נמצאו משתמשים
              </TableCell>
            </TableRow>
          ) : (
            users.map(user => (
              <TableRow key={user.id}>
                <TableCell>{user.first_name}</TableCell>
                <TableCell>{user.last_name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.phone}</TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell align="center">
                  <IconButton color="primary" onClick={() => openEditModal(user)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(user.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {/* Modal Form */}
      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingUser ? 'עריכת משתמש' : 'הוספת משתמש חדש'}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <TextField
            label="שם פרטי"
            value={formValues.first_name}
            onChange={e => handleChange('first_name', e.target.value)}
            error={!!formErrors.first_name}
            helperText={formErrors.first_name}
            required
          />
          <TextField
            label="שם משפחה"
            value={formValues.last_name}
            onChange={e => handleChange('last_name', e.target.value)}
            error={!!formErrors.last_name}
            helperText={formErrors.last_name}
            required
          />
          <TextField
            label="אימייל"
            type="email"
            value={formValues.email}
            onChange={e => handleChange('email', e.target.value)}
            error={!!formErrors.email}
            helperText={formErrors.email}
            required
          />
          <TextField
            label="טלפון"
            value={formValues.phone}
            onChange={e => handleChange('phone', e.target.value)}
            error={!!formErrors.phone}
            helperText={formErrors.phone}
            required
          />
          <TextField
            label="תפקיד"
            select
            value={formValues.role}
            onChange={e => handleChange('role', e.target.value)}
          >
            <MenuItem value="student">Student</MenuItem>
            <MenuItem value="manager">Manager</MenuItem>
          </TextField>
          <TextField
            label="סיסמה"
            type="password"
            value={formValues.password}
            onChange={e => handleChange('password', e.target.value)}
            error={!!formErrors.password}
            helperText={formErrors.password || (editingUser ? 'השאר ריק אם לא רוצים לשנות' : '')}
            required={!editingUser}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setModalOpen(false)}>בטל</Button>
          <Button variant="contained" onClick={handleSubmit}>
            שמור
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UsersList;
