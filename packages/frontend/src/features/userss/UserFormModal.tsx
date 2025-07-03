import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Stack } from '@mui/material';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: any) => void;
  initialValues?: any;
}

const UserFormModal: React.FC<Props> = ({ open, onClose, onSubmit, initialValues }) => {
  const [values, setValues] = React.useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    role: 'student',
    password: '',
    ...initialValues
  });

  React.useEffect(() => {
    if (initialValues) setValues(initialValues);
  }, [initialValues]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{initialValues ? 'עריכת משתמש' : 'הוספת משתמש'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField name="first_name" label="שם פרטי" fullWidth value={values.first_name} onChange={handleChange} />
          <TextField name="last_name" label="שם משפחה" fullWidth value={values.last_name} onChange={handleChange} />
          <TextField name="email" label="אימייל" type="email" fullWidth value={values.email} onChange={handleChange} />
          <TextField name="phone" label="טלפון" fullWidth value={values.phone} onChange={handleChange} />
          <TextField name="role" label="תפקיד" fullWidth value={values.role} onChange={handleChange} />
          <TextField name="password" label="סיסמא" type="password" fullWidth value={values.password} onChange={handleChange} />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>ביטול</Button>
        <Button variant="contained" onClick={() => onSubmit(values)}>שמירה</Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserFormModal;
