import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { SignUpFormValues } from '../authTypes';
import GoogleLoginButton from './GoogleLoginButton';
import { Button, FormControl, InputLabel, OutlinedInput, FormHelperText, Typography, Box, CircularProgress, Select, MenuItem } from '@mui/material';

const signUpSchema = z.object({
  firstName: z.string().min(2, 'שם פרטי חובה'),
  lastName: z.string().min(2, 'שם משפחה חובה'),
  email: z.string().email('כתובת אימייל לא תקינה'),
  password: z.string().min(6, 'הסיסמה חייבת להיות לפחות 6 תווים'),
  phone: z.string().optional(),
  role: z.enum(['student', 'manager']),
  group: z.string().optional(),
});

interface SignUpProps {
  onSubmit: (data: SignUpFormValues) => void;
  onGoogleSignIn: () => void;
  onGithubSignIn: () => void;
  isLoading?: boolean;
}

export default function SignUp({ onSubmit, onGoogleSignIn, onGithubSignIn, isLoading = false }: SignUpProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
  });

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
        הצטרפות
      </Typography>

      <GoogleLoginButton 
        onGoogleLogIn={onGoogleSignIn} 
        onGithubLogIn={onGithubSignIn}
        disabled={isLoading}
      />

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

        <FormControl sx={{ m: 1, width: '100%' }} variant="outlined" error={!!errors.email}>
          <InputLabel htmlFor="email">אימייל</InputLabel>
          <OutlinedInput
            id="email"
            type="email"
            {...register('email')}
            label="אימייל"
            disabled={isLoading}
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
          <InputLabel htmlFor="phone">טלפון (אופציונלי)</InputLabel>
          <OutlinedInput
            id="phone"
            type="tel"
            {...register('phone')}
            label="טלפון (אופציונלי)"
            disabled={isLoading}
          />
        </FormControl>

        <FormControl sx={{ m: 1, width: '100%' }} variant="outlined" error={!!errors.role}>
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
        </FormControl>

        <FormControl sx={{ m: 1, width: '100%' }} variant="outlined">
          <InputLabel htmlFor="group">קבוצה (אופציונלי)</InputLabel>
          <OutlinedInput
            id="group"
            type="text"
            {...register('group')}
            label="קבוצה (אופציונלי)"
            disabled={isLoading}
          />
        </FormControl>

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
            'הירשם'
          )}
        </Button>
      </form>
    </Box>
  );
}