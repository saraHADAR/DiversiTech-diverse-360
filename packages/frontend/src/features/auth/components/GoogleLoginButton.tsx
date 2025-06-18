import { useState } from 'react';
import { Button, Box, Typography } from '@mui/material';
import { signInWithGoogle, signInWithGitHub } from './firebase'; // או מאיפה שמממשים את הלוגיקה

type Props = {
  onGoogleLogIn: () => void;
  onGithubLogIn: () => void;
  disabled?: boolean;
};

const GoogleLoginButton: React.FC<Props> = ({ onGoogleLogIn, onGithubLogIn, disabled = false }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setError(null);
    if (loading || disabled) return;
    setLoading(true);
    try {
      await onGoogleLogIn();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGitHubLogin = async () => {
    setError(null);
    if (loading || disabled) return;
    setLoading(true);
    try {
      await onGithubLogIn();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ width: '100%', mt: 2 }}>
      <Button 
        onClick={handleGoogleLogin} 
        disabled={loading || disabled} 
        variant="contained" 
        fullWidth
        sx={{ 
          mb: 2,
          backgroundColor: '#4285F4',
          '&:hover': {
            backgroundColor: '#357ABD',
          }
        }}
      >
        התחבר עם Google
      </Button>
      <Button 
        onClick={handleGitHubLogin} 
        disabled={loading || disabled} 
        variant="contained"
        fullWidth
        sx={{ 
          backgroundColor: '#24292e',
          '&:hover': {
            backgroundColor: '#1b1f23',
          }
        }}
      >
        התחבר עם GitHub
      </Button>
      {error && (
        <Typography color="error" sx={{ mt: 2, textAlign: 'center' }}>
          {error}
        </Typography>
      )}
    </Box>
  );
};

export default GoogleLoginButton;
