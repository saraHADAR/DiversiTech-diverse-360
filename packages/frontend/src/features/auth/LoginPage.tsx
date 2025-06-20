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
  const [loginError, setLoginError] = useState<string | null>(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [login] = useLoginMutation();
  const [register] = useRegisterMutation();
  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);

  const handleLogIn = async (data: LogInValues) => {
    setLoading(true);
    setLoginError(null);
    try {
      const response = await login(data).unwrap();
      dispatch(setCredentials(response.data));
      navigate('/');
    } catch (error: any) {
      console.error('Login failed:', error);
      const message = error?.data?.message || 'שגיאה בהתחברות. בדוק את הפרטים ונסה שוב.';
      setLoginError(message);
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
    setLoginError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const loggedInUser = result.user;
      const idToken = await loggedInUser.getIdToken();

      const response = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          idToken,
          user: {
            uid: loggedInUser.uid,
            email: loggedInUser.email,
            displayName: loggedInUser.displayName,
            photoURL: loggedInUser.photoURL
          }
        }),
      });
      const data = await response.json();

      if (data.success) {
        if (data.isNewUser) {
          console.log('🆕 New user needs registration');

          navigate('/signup', { 
            state: { 
              googleUser: data.data.user,
              fromGoogle: true 
            } 
          });
        } else {
          console.log('👤 Existing user logging in');
          dispatch(setCredentials({
            user: data.data.user,
            token: data.data.token,
          }));
          localStorage.setItem('token', data.data.token);
          navigate('/');
        }
      } else {
        setLoginError(data.message || 'שגיאה בהתחברות עם Google');
      }
    } catch (error) {
      setLoginError('שגיאה בהתחברות עם Google');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGithubLogIn = async () => {
    setLoading(true);
    setLoginError(null);
    try {
      const result = await signInWithPopup(auth, githubProvider);
      const loggedInUser = result.user;
      const idToken = await loggedInUser.getIdToken();

      // Send both idToken and user data to your backend
      const response = await fetch('/api/auth/github', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idToken,
          user: {
            uid: loggedInUser.uid,
            email: loggedInUser.email,
            displayName: loggedInUser.displayName,
            photoURL: loggedInUser.photoURL
          }
        }),
      });
      const data = await response.json();

      if (data.success) {
        if (data.isNewUser) {
          console.log('🆕 New user needs registration (GitHub)');
          navigate('/signup', {
            state: {
              googleUser: data.data.user, // for compatibility with signup page
              fromGoogle: false,
              fromGithub: true
            }
          });
        } else {
          console.log('👤 Existing user logging in (GitHub)');
          dispatch(setCredentials({
            user: data.data.user,
            token: data.data.token,
          }));
          localStorage.setItem('token', data.data.token);
          navigate('/');
        }
      } else {
        setLoginError(data.message || 'שגיאה בהתחברות עם GitHub');
      }
    } catch (error) {
      setLoginError('שגיאה בהתחברות עם GitHub');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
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
        errorMessage={loginError}
      />
    </Box>
  );
}