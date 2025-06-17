import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import LogInForm from './components/LogInForm';
import {
  auth,
  googleProvider,
  githubProvider,
  // facebookProvider אם תשתמשי בו בהמשך
} from "./components/firebase";
import { signInWithPopup } from "firebase/auth";
import { useLoginMutation } from './authApi';
import { setCredentials, logout } from './authSlice';
import { LogInValues } from './authTypes';
import { RootState } from '../../app/store';
import { Button, Typography, Box, Divider } from '@mui/material';

export default function LogInPage() {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [login] = useLoginMutation();
  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);

  const handleLogIn = async (data: LogInValues) => {
    setLoading(true);
    try {
      const response = await login(data).unwrap();
      dispatch(setCredentials(response.data));
      alert('התחברת בהצלחה!');
      // לא מנווטים אוטומטית לדף הבית
    } catch (error: any) {
      alert(`שגיאה בהתחברות: ${error?.data?.message || 'שגיאה כללית'}`);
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
      alert(`ברוכה הבאה ${loggedInUser.displayName || 'משתמשת'}`);
      // לא מנווטים אוטומטית לדף הבית
    } catch (error) {
      console.error('שגיאה בהתחברות עם Google:', error);
      alert('שגיאה בהתחברות עם Google – ראו קונסולה');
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
      alert(`ברוכה הבאה ${loggedInUser.displayName || 'משתמשת'}`);
      // לא מנווטים אוטומטית לדף הבית
    } catch (error) {
      console.error('שגיאה בהתחברות עם GitHub:', error);
      alert('שגיאה בהתחברות עם GitHub – ראו קונסולה');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    alert('התנתקת בהצלחה!');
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
          <Divider sx={{ my: 4 }} />
          <Typography variant="h6" gutterBottom>
            התחבר כמשתמש אחר
          </Typography>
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