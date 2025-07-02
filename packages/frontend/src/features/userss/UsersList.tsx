import React, { useState } from 'react';
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  Button, IconButton, Typography, Box, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ImportCSVButton from './ImportCSVButton'; // אם אין, אפשר להחליף בכפתור רגיל

type Role = 'student' | 'manager';

export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string; // ללא +972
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

const initialUsers: User[] = [
  { id: 'u1', first_name: 'אילה', last_name: 'יערי', email: 'ila.yari@example.com', phone: '0501111111', role: 'student', created_at: new Date().toISOString(), password: 'Aa1!aaaa' },
  { id: 'u2', first_name: 'יפית', last_name: 'בר שאול', email: 'yafit.barsaul@example.com', phone: '0502222222', role: 'student', created_at: new Date().toISOString(), password: 'Bb2@bbbb' },
  { id: 'u3', first_name: 'שרה', last_name: 'הדר', email: 'sara.hadar@example.com', phone: '0503333333', role: 'student', created_at: new Date().toISOString(), password: 'Cc3#cccc' },
  { id: 'u4', first_name: 'שושי', last_name: 'ארנפלד', email: 'shoshi.erenfeld@example.com', phone: '0504444444', role: 'student', created_at: new Date().toISOString(), password: 'Dd4$dddd' },
  { id: 'u5', first_name: 'מלכה', last_name: 'רחל', email: 'malka.rachel@example.com', phone: '0505555555', role: 'student', created_at: new Date().toISOString(), password: 'Ee5%eeee' },
  { id: 'u6', first_name: 'נאוה', last_name: 'שירה', email: 'navah.shira@example.com', phone: '0506666666', role: 'student', created_at: new Date().toISOString(), password: 'Ff6^ffff' },
  { id: 'u7', first_name: 'יעקובוביץ', last_name: 'ניימן', email: 'yaacovowitz.neiman@example.com', phone: '0507777777', role: 'student', created_at: new Date().toISOString(), password: 'Gg7&gggg' },
  { id: 'u8', first_name: 'כהן', last_name: 'שרגא', email: 'cohen.shraga@example.com', phone: '0508888888', role: 'student', created_at: new Date().toISOString(), password: 'Hh8*hhhh' },
  { id: 'u9', first_name: 'שירה', last_name: 'מיכל', email: 'shira.michal@example.com', phone: '0509999999', role: 'student', created_at: new Date().toISOString(), password: 'Ii9(iiii' },
  { id: 'u10', first_name: 'מירה', last_name: 'רפפורט', email: 'mira.rapaport@example.com', phone: '0501010101', role: 'student', created_at: new Date().toISOString(), password: 'Jj0)jjjj' },
  { id: 'u11', first_name: 'אביבה', last_name: 'ציפי', email: 'aviva.tzipi@example.com', phone: '0501121212', role: 'student', created_at: new Date().toISOString(), password: 'Kk1_kkkk' },
  { id: 'u12', first_name: 'אילה', last_name: 'פוגל', email: 'ila.fogel@example.com', phone: '0501131313', role: 'student', created_at: new Date().toISOString(), password: 'Ll2+llll' },
  { id: 'u13', first_name: 'קנטור', last_name: 'בר שאול', email: 'kantor.barsaul@example.com', phone: '0501141414', role: 'student', created_at: new Date().toISOString(), password: 'Mm3=mmmm' },
  { id: 'u14', first_name: 'לנדמן', last_name: 'דויטש', email: 'landman.deutsch@example.com', phone: '0501151515', role: 'student', created_at: new Date().toISOString(), password: 'Nn4{nnnn' },
  { id: 'u15', first_name: 'אביבה', last_name: 'ציפי', email: 'aviva.tzipi2@example.com', phone: '0501161616', role: 'student', created_at: new Date().toISOString(), password: 'Oo5}oooo' },
  { id: 'u16', first_name: 'בר שאול', last_name: 'לנדמן', email: 'barsaul.landman@example.com', phone: '0501171717', role: 'manager', created_at: new Date().toISOString(), password: 'Pp6|pppp' },
  { id: 'u17', first_name: 'אילה', last_name: 'tzippy', email: 'ila.tzippy@example.com', phone: '0501181818', role: 'student', created_at: new Date().toISOString(), password: 'Qq7~qqqq' },
  { id: 'u18', first_name: 'יפיתוש', last_name: 'דויטש', email: 'yafitosh.deutsch@example.com', phone: '0501191919', role: 'manager', created_at: new Date().toISOString(), password: 'Rr8:rrrr' },
  { id: 'u19', first_name: 'weisnshtern', last_name: 'בר שאול', email: 'weisnshtern.barsaul@example.com', phone: '0501202020', role: 'student', created_at: new Date().toISOString(), password: 'Ss9;ssss' },
  { id: 'u20', first_name: 'Tzipi', last_name: 'Shoshi', email: 'tzipi.shoshi@example.com', phone: '0501212121', role: 'student', created_at: new Date().toISOString(), password: 'Tt0@tttt' },
];

const BUTTON_COLOR = '#2C1F54';

const UsersList: React.FC = () => {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formValues, setFormValues] = useState<UserInput>(emptyUserInput);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof UserInput, string>>>({});

  const generateId = () => Math.random().toString(36).substring(2, 9);
  const getNowISOString = () => new Date().toISOString();

  const validate = (values: UserInput) => {
    const errors: Partial<Record<keyof UserInput, string>> = {};

    if (!values.first_name.trim()) errors.first_name = 'שדה חובה';
    if (!values.last_name.trim()) errors.last_name = 'שדה חובה';

    if (!values.email.trim()) errors.email = 'שדה חובה';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      errors.email = 'כתובת מייל לא תקינה';
    else if (users.some(u => u.email === values.email && (!editingUser || u.id !== editingUser.id)))
      errors.email = 'כתובת מייל קיימת';

    if (!values.password.trim() && !editingUser) errors.password = 'שדה חובה';
    else if (values.password.trim()) {
      if (!/[A-Z]/.test(values.password)) errors.password = 'חייב להכיל לפחות אות גדולה';
      if (!/[a-z]/.test(values.password)) errors.password = 'חייב להכיל לפחות אות קטנה';
      if (!/[0-9]/.test(values.password)) errors.password = 'חייב להכיל לפחות ספרה';
      if (!/[^A-Za-z0-9]/.test(values.password)) errors.password = 'חייב להכיל לפחות תו מיוחד';
    }

    if (!values.phone.trim()) errors.phone = 'שדה חובה';
    else if (!/^\d{7,15}$/.test(values.phone))
      errors.phone = 'מספר טלפון לא תקין (7-15 ספרות, ללא + או קידומת)';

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
      password: '',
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
      setUsers(prev =>
        prev.map(u =>
          u.id === editingUser.id
            ? { ...u, ...formValues, password: formValues.password.trim() ? formValues.password : u.password }
            : u
        )
      );
    } else {
      const newUser: User = {
        id: generateId(),
        created_at: getNowISOString(),
        ...formValues,
      };
      setUsers(prev => [...prev, newUser]);
    }

    setModalOpen(false);
  };

  const handleImportUsers = (importedUsers: Omit<User, 'id' | 'created_at'>[]) => {
    const newUsers = importedUsers.map(u => ({
      id: generateId(),
      created_at: getNowISOString(),
      ...u,
    }));

    const filteredNewUsers = newUsers.filter(nu =>
      !users.some(existing => existing.email === nu.email)
    );

    setUsers(prev => [...prev, ...filteredNewUsers]);
  };

  return (
    <Box sx={{ maxWidth: 900, margin: 'auto', padding: 3, bgcolor: '#f9f9f9', borderRadius: 2, boxShadow: 3 }}>
      <Typography
        variant="h4"
        mb={2}
        textAlign="center"
        sx={{ color: BUTTON_COLOR, fontWeight: 'bold' }}
      >
        ניהול משתמשים
      </Typography>

     <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 2 }}>
  <Button
    variant="contained"
    onClick={openAddModal}
    sx={{
      backgroundColor: BUTTON_COLOR,
      color: 'white',
      textTransform: 'none',
      '&:hover': {
        backgroundColor: '#4e4480',
      },
    }}
  >
    הוספת משתמש
  </Button>

  <ImportCSVButton
    onImport={handleImportUsers}
    variant="contained"
    sx={{
      backgroundColor: BUTTON_COLOR,
      color: 'white',
      textTransform: 'none',
      '&:hover': {
        backgroundColor: '#4e4480',
      },
    }}
  />
</Box>
      <Table sx={{ bgcolor: 'white', borderRadius: 1, boxShadow: 1 }}>
        <TableHead>
          <TableRow>
            <TableCell align="center">שם פרטי</TableCell>
            <TableCell align="center">שם משפחה</TableCell>
            <TableCell align="center">אימייל</TableCell>
            <TableCell align="center">טלפון</TableCell>
            <TableCell align="center">תפקיד</TableCell>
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
                <TableCell align="center">{user.first_name}</TableCell>
                <TableCell align="center">{user.last_name}</TableCell>
                <TableCell align="center">{user.email}</TableCell>
                <TableCell align="center">{user.phone}</TableCell>
                <TableCell align="center">{user.role}</TableCell>
                <TableCell align="center" sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                  <IconButton
                    color="inherit"
                    onClick={() => openEditModal(user)}
                    sx={{
                      color: BUTTON_COLOR,
                      '&:hover': { color: '#4e4480' },
                    }}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    color="inherit"
                    onClick={() => handleDelete(user.id)}
                    sx={{
                      color: BUTTON_COLOR,
                      '&:hover': { color: '#4e4480' },
                    }}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ color: BUTTON_COLOR }}>{editingUser ? 'עריכת משתמש' : 'הוספת משתמש חדש'}</DialogTitle>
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
        <DialogActions sx={{ gap: 1, justifyContent: 'flex-start', padding: '16px 24px' }}>
          <Button
            onClick={() => setModalOpen(false)}
            sx={{
              color: BUTTON_COLOR,
              borderColor: BUTTON_COLOR,
              textTransform: 'none',
              '&:hover': { backgroundColor: '#443b73', color: '#e0dff5', borderColor: BUTTON_COLOR },
            }}
            variant="outlined"
          >
            בטל
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              backgroundColor: BUTTON_COLOR,
              color: 'white',
              textTransform: 'none',
              '&:hover': { backgroundColor: '#4e4480' },
            }}
          >
            שמור
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UsersList;
