import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { SignUpFormValues } from '../authTypes';
import { useEffect } from 'react';

import {
  Button, FormControl, InputLabel, OutlinedInput, FormHelperText,
  Typography, Box, CircularProgress, Select, MenuItem
} from '@mui/material';


const signUpSchema = z.object({
 firstName: z.string().min(2, 'שם פרטי חובה').regex(/^[A-Za-zא-ת]+$/, 'שם פרטי חייב להכיל אותיות בלבד'),
lastName: z.string().min(2, 'שם משפחה חובה').regex(/^[A-Za-zא-ת]+$/, 'שם משפחה חייב להכיל אותיות בלבד'),
// id: z.string().regex(/^\d{9}$/, 'תעודת זהות חייבת להכיל בדיוק 9 ספרות'),
  email: z.string().email('כתובת אימייל לא תקינה'),
password: z.string()
  .min(8, 'הסיסמה חייבת להיות לפחות 8 תווים')
  .regex(/[A-Z]/, 'הסיסמה חייבת לכלול לפחות אות גדולה אחת')
  .regex(/[a-z]/, 'הסיסמה חייבת לכלול לפחות אות קטנה אחת')
  .regex(/[0-9]/, 'הסיסמה חייבת לכלול לפחות ספרה אחת')
  .regex(/[\W_]/, 'הסיסמה חייבת לכלול לפחות תו מיוחד אחד'),
phone: z.string().regex(/^\d{10}$/, 'מספר טלפון חייב להכיל 10 ספרות בדיוק'),
  // role: z.enum(['student']),
  // group: z.string().optional(),
});

interface SignUpProps {
  onSubmit: (data: SignUpFormValues) => void;

  isLoading?: boolean;
  googleUser?: any;
}

export default function SignUp({ onSubmit, isLoading = false, googleUser }: SignUpProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<SignUpFormValues>({

    resolver: zodResolver(signUpSchema),
  });

  // Pre-fill form with Google user data if available
  useEffect(() => {
    if (googleUser) {
      setValue('firstName', googleUser.first_name || '');
      setValue('lastName', googleUser.last_name || '');
      setValue('email', googleUser.email || '');
    }
  }, [googleUser, setValue]);

  return (

    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',

 
      gap: 2,
      padding: 3,
      maxWidth: '400px',
      margin: '0 auto'
    }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {googleUser ? 'השלם את ההרשמה' : 'הצטרפות'}
      </Typography>

      {googleUser && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          התחברת עם Google. אנא השלם את הפרטים החסרים:
        </Typography>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ width: '100%' }}>
        <FormControl sx={{ m: 1, width: '100%' }} variant="outlined" error={!!errors.firstName}>
          <InputLabel htmlFor="firstName">שם פרטי</InputLabel>
          <OutlinedInput
            id="firstName"
            type="text"
            {...register('firstName')}
            label="שם פרטי"
            disabled={isLoading}
          />
          {errors.firstName && <FormHelperText>{errors.firstName.message}</FormHelperText>}
        </FormControl>

        <FormControl sx={{ m: 1, width: '100%' }} variant="outlined" error={!!errors.lastName}>
          <InputLabel htmlFor="lastName">שם משפחה</InputLabel>
          <OutlinedInput
            id="lastName"
            type="text"
            {...register('lastName')}
            label="שם משפחה"
            disabled={isLoading}
          />
          {errors.lastName && <FormHelperText>{errors.lastName.message}</FormHelperText>}
        </FormControl>
{/* <FormControl sx={{ m: 1, width: '100%' }} variant="outlined">
  <InputLabel htmlFor="id">תעודת זהות</InputLabel>
  <OutlinedInput
    id="ID"
    type="text"
    {...register('id')}
    label="תעודת זהות"
    disabled={isLoading}
  />


</FormControl> */}
        <FormControl sx={{ m: 1, width: '100%' }} variant="outlined" error={!!errors.email}>
          <InputLabel htmlFor="email">אימייל</InputLabel>
          <OutlinedInput
            id="email"
            type="email"
            {...register('email')}
            label="אימייל"
            disabled={isLoading || !!googleUser}
          />
          {errors.email && <FormHelperText>{errors.email.message}</FormHelperText>}
        </FormControl>

        <FormControl sx={{ m: 1, width: '100%' }} variant="outlined" error={!!errors.password}>
          <InputLabel htmlFor="password">סיסמה</InputLabel>
          <OutlinedInput
            id="password"
            type="password"
            {...register('password')}
            label="סיסמה"
            disabled={isLoading}
          />
          {errors.password && <FormHelperText>{errors.password.message}</FormHelperText>}
        </FormControl>

        <FormControl sx={{ m: 1, width: '100%' }} variant="outlined">
          <InputLabel htmlFor="phone">טלפון</InputLabel>
          <OutlinedInput
            id="phone"
            type="tel"
            {...register('phone')}
            label="טלפון"
            disabled={isLoading}
          />
        </FormControl>

        {/* <FormControl sx={{ m: 1, width: '100%' }} variant="outlined" error={!!errors.role}>
          <InputLabel htmlFor="role">תפקיד</InputLabel>
          <Select
            id="role"
            {...register('role')}
            label="תפקיד"
            disabled={isLoading}
          >
            <MenuItem value="student">סטודנט</MenuItem>
            <MenuItem value="manager">מנהל</MenuItem>
          </Select>
          {errors.role && <FormHelperText>{errors.role.message}</FormHelperText>}
        </FormControl> */}

        {/* <FormControl sx={{ m: 1, width: '100%' }} variant="outlined">
          <InputLabel htmlFor="group">קבוצה (אופציונלי)</InputLabel>
          <OutlinedInput
            id="group"
            type="text"
            {...register('group')}
            label="קבוצה (אופציונלי)"
            disabled={isLoading}
          />
        </FormControl> */}

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          disabled={isLoading}
          sx={{

            mt: 2,
            mb: 2,
            height: '48px',
            fontSize: '1.1rem',
            position: 'relative'
          }}
        >
          {isLoading ? (
            <CircularProgress
              size={24}
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                marginTop: '-12px',
                marginLeft: '-12px',
              }}
            />
          ) : (
            googleUser ? 'השלם הרשמה' : 'הירשם'
          )}
        </Button>
      </form>
    </Box>
  );
}
