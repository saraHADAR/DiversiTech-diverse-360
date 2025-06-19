import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import LogInForm from './components/LogInForm';
import {
  auth,
  googleProvider,
  githubProvider,
} from "./components/firebase";
import { signInWithPopup } from "firebase/auth";
import { useLoginMutation, useRegisterMutation } from './authApi';
import { setCredentials, logout } from './authSlice';
import { LogInValues, SignUpFormValues } from './authTypes';
import { RootState } from '../../app/store';
import { Button, Typography, Box } from '@mui/material';

export default function LogInPage() {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [login] = useLoginMutation();
  const [register] = useRegisterMutation();
  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);

  const handleLogIn = async (data: LogInValues) => {
    setLoading(true);
    try {
      const response = await login(data).unwrap();
      dispatch(setCredentials(response.data));
      navigate('/');
    } catch (error: any) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (data: SignUpFormValues) => {
    setLoading(true);
    try {
      const response = await register(data).unwrap();
      const loginResponse = await login({ userName: data.email, password: data.password }).unwrap();
      dispatch(setCredentials(loginResponse.data));
      navigate('/');
    } catch (error: any) {
      console.error('Registration failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogIn = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const loggedInUser = result.user;
      console.log('התחברות עם Google הצליחה:', loggedInUser);
      navigate('/');
    } catch (error) {
      console.error('שגיאה בהתחברות עם Google:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGithubLogIn = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, githubProvider);
      const loggedInUser = result.user;
      console.log('התחברות עם GitHub הצליחה:', loggedInUser);
      navigate('/');
    } catch (error) {
      console.error('שגיאה בהתחברות עם GitHub:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 3 }}>
      {isLoggedIn && (
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="h5" gutterBottom>
            {`ברוך הבא ${user?.firstName || 'משתמש'}!`}
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            onClick={handleLogout}
            disabled={loading}
            sx={{ mt: 2 }}
          >
            התנתק
          </Button>
        </Box>
      )}
      <LogInForm
        onSubmit={handleLogIn}
        onGoogleLogIn={handleGoogleLogIn}
        onGithubLogIn={handleGithubLogIn}
        isLoading={loading}
      />
    </Box>
  );
}