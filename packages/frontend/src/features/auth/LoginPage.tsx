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
      dispatch(setCredentials({
        user: {
          ...response.data.user,
          firstName: response.data.user.firstName || response.data.user.displayName || (response.data.user.email ? response.data.user.email.split('@')[0] : 'משתמש')
        },
        token: response.data.token,
      }));
      navigate('/');
    } catch (error: any) {
      console.error('Login failed:', error);
      const message = error?.data?.message || 'שגיאה בהתחברות. בדוק את הפרטים ונסה שוב.';
      setLoginError(message);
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
            user: {
              ...data.data.user,
              firstName: data.data.user.firstName || data.data.user.displayName || (data.data.user.email ? data.data.user.email.split('@')[0] : 'משתמש')
            },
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
            user: {
              ...data.data.user,
              firstName: data.data.user.firstName || data.data.user.displayName || (data.data.user.email ? data.data.user.email.split('@')[0] : 'משתמש')
            },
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
    <div
    // style={{
    //   minHeight: "100vh",
    //   width: "100vw",
    //   backgroundImage: "url('/images/login.png')",
    //   backgroundSize: "cover",
    //   marginTop: "-80px",
    // }}
  >
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 3 }}>
      {isLoggedIn && (
        <Box sx={{ mb: 4, textAlign: 'center'}}>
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
        isLoading={loading}
        errorMessage={loginError}
      />
    </Box>
    </div>

  );
}