import * as React from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, FormControl, InputLabel, InputAdornment, IconButton, OutlinedInput, FormHelperText, Typography, Box, CircularProgress, Link } from '@mui/material';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import GoogleLoginButton from './GoogleLoginButton';
import '../../../App.css';
import { LogInValues } from '../authTypes';
import { useSelector } from 'react-redux';
import { RootState } from '../../../app/store';
import { Link as RouterLink } from 'react-router-dom';

const loginSchema = z.object({
  userName: z.string().min(2, 'שם משתמש חובה'),
  password: z.string().min(6, 'הסיסמה חייבת להיות לפחות 6 תווים'),
});

type LogInFormProps = {
  onSubmit: (data: LogInValues) => void;
  onGoogleLogIn: () => void;
  onGithubLogIn: () => void;
  isLoading?: boolean;
};

const LogInForm: React.FC<LogInFormProps> = ({ onSubmit, onGoogleLogIn, onGithubLogIn, isLoading = false }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LogInValues>({
    resolver: zodResolver(loginSchema),
  });

  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => setShowPassword((prev) => !prev);
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => event.preventDefault();

  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);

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
        {isLoggedIn ? 'התחבר כמשתמש אחר' : 'התחברות'}
      </Typography>
      <form className="loginForm" onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* USERNAME FIELD */}
        <FormControl sx={{ m: 1, width: '100%' }} variant="outlined" error={!!errors.userName}>
          <InputLabel htmlFor="username">שם משתמש</InputLabel>
          <OutlinedInput
            id="username"
            type="text"
            {...register('userName')}
            endAdornment={
              <InputAdornment position="end">
                <AccountCircle />
              </InputAdornment>
            }
            label="שם משתמש"
            disabled={isLoading}
          />
          {errors.userName && <FormHelperText>{errors.userName.message}</FormHelperText>}
        </FormControl>

        {/* PASSWORD FIELD */}
        <FormControl sx={{ m: 1, width: '100%' }} variant="outlined" error={!!errors.password}>
          <InputLabel htmlFor="password">סיסמה</InputLabel>
          <OutlinedInput
            id="password"
            type={showPassword ? 'text' : 'password'}
            {...register('password')}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge="end"
                  disabled={isLoading}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
            label="סיסמה"
            disabled={isLoading}
          />
          {errors.password && <FormHelperText>{errors.password.message}</FormHelperText>}
        </FormControl>

        {/* SUBMIT BUTTON */}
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
            'התחבר'
          )}
        </Button>

        {/* SIGN UP LINK */}
        {!isLoggedIn && (
          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
            עדיין לא נרשמת?{' '}
            <Link component={RouterLink} to="/signup" color="primary">
              להרשמה
            </Link>
          </Typography>
        )}

        {/* SOCIAL LOGIN */}
        <GoogleLoginButton 
          onGoogleLogIn={onGoogleLogIn} 
          onGithubLogIn={onGithubLogIn}
          disabled={isLoading}
        />
      </form>
    </Box>
  );
};

export default LogInForm;

