
import  { useState } from 'react';
import { Button } from '@mui/material';
import { signInWithGoogle, signInWithGitHub } from './firebase'; // או מאיפה שמממשים את הלוגיקה
type Props = {
  onGoogleLogIn: () => void;
  onGithubLogIn: () => void;
};
const GoogleLoginButton: React.FC<Props> = ({ onGoogleLogIn, onGithubLogIn }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setError(null);
    if (loading) return;
    setLoading(true);
    try {
      const user = await signInWithGoogle();
      console.log('Google User:', user);
      // המשך תהליך - למשל שמירת משתמש ב-state גלובלי או ניווט
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGitHubLogin = async () => {
    setError(null);
    if (loading) return;
    setLoading(true);
    try {
      const user = await signInWithGitHub();
      console.log('GitHub User:', user);
      // המשך תהליך
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Button onClick={handleGoogleLogin} disabled={loading} variant="contained" style={{ marginRight: 10 }}>
        התחבר עם Google
      </Button>
      <Button onClick={handleGitHubLogin} disabled={loading} variant="contained">
        התחבר עם GitHub
      </Button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default GoogleLoginButton;
