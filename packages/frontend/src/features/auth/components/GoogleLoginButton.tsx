import { useState } from 'react';
import { Button, Box, Typography } from '@mui/material';
import { auth, googleProvider, githubProvider } from './firebase';
import { signInWithPopup } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../authSlice';

const PROVIDERS = {
  google: googleProvider,
  github: githubProvider,
};

const PROVIDER_LABELS: Record<'google' | 'github', string> = {
  google: 'Google',
  github: 'GitHub',
};

const PROVIDER_COLORS: Record<'google' | 'github', string> = {
  google: '#4285F4',
  github: '#24292e',
};

const PROVIDER_HOVER_COLORS: Record<'google' | 'github', string> = {
  google: '#357ABD',
  github: '#1b1f23',
};

export default function GoogleLoginButton({ disabled = false }) {
  const [loading, setLoading] = useState<'google' | 'github' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loginError, setLoginError] = useState<string | null>(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleProviderLogin = async (providerKey: 'google' | 'github') => {
    setError(null);
    setLoginError(null);
    setLoading(providerKey);
    try {
      const result = await signInWithPopup(auth, PROVIDERS[providerKey]);
      const loggedInUser = result.user;
      const idToken = await loggedInUser.getIdToken();
      const endpoint = providerKey === 'google' ? '/api/auth/google' : '/api/auth/github';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idToken,
          user: {
            uid: loggedInUser.uid,
            email: loggedInUser.email,
            displayName: loggedInUser.displayName,
            photoURL: loggedInUser.photoURL,
          },
        }),
      });
      const data = await response.json();
      if (data.success) {
        if (data.isNewUser) {
          navigate('/signup', {
            state: {
              googleUser: data.data.user, // for compatibility with signup page
              fromGoogle: providerKey === 'google',
              fromGithub: providerKey === 'github',
            },
          });
        } else {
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
        setLoginError(data.message || `שגיאה בהתחברות עם ${PROVIDER_LABELS[providerKey]}`);
      }
    } catch (err: any) {
      if (err.code === 'auth/account-exists-with-different-credential') {
        setLoginError('כבר קיים חשבון עם אימייל זה. יש להתחבר עם Google או עם הספק המקורי איתו נרשמת.');
      } else {
        setLoginError(`שגיאה בהתחברות עם ${PROVIDER_LABELS[providerKey]}`);
        setError(String(err));
      }
    } finally {
      setLoading(null);
    }
  };

  return (
    <Box sx={{ width: '100%', mt: 2 }}>
      <Button
        onClick={() => handleProviderLogin('google')}
        disabled={!!loading || disabled}
        variant="contained"
        fullWidth
        sx={{
          mb: 2,
          backgroundColor: PROVIDER_COLORS.google,
          '&:hover': {
            backgroundColor: PROVIDER_HOVER_COLORS.google,
          },
        }}
      >
        התחבר עם Google
      </Button>
      <Button
        onClick={() => handleProviderLogin('github')}
        disabled={!!loading || disabled}
        variant="contained"
        fullWidth
        sx={{
          backgroundColor: PROVIDER_COLORS.github,
          '&:hover': {
            backgroundColor: PROVIDER_HOVER_COLORS.github,
          },
        }}
      >
        התחבר עם GitHub
      </Button>
      {error && (
        <Typography color="error" sx={{ mt: 2, textAlign: 'center' }}>
          {error}
        </Typography>
      )}
      {loginError && (
        <Typography color="error" sx={{ mt: 2, textAlign: 'center' }}>
          {loginError}
        </Typography>
      )}
    </Box>
  );
}
