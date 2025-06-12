// // import React from 'react'
// // import { signInWithRedirect, getRedirectResult ,signInWithPopup} from "firebase/auth"
// // import { auth, googleProvider, githubProvider, facebookProvider } from "./firebase";
// // import {useState,useEffect} from 'react'
// // const GoogleLoginButton = () => {

// //       const [loading, setLoading] = useState(false);


// //   const loginWithGoogle = async () => {
// //     if (loading) return; // לא להתחיל אם כבר טוען
// //     setLoading(true);
// //     try {
// //       const result = await signInWithPopup(auth, googleProvider);
// //       console.log("Google User:", result.user);
// //     } catch (error:any) {
// //       console.error(error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };
  
// //       const loginWithGitHub = () => {
// //       signInWithPopup(auth, githubProvider)
// //       };

// //        useEffect(() => {
// //   getRedirectResult(auth)
// //     .then((result:any) => {
// //       if (result) {
// //         console.log("User:", result.user);
// //       }
// //     })
// //     .catch((error:any) => {
// //       console.error("Redirect Error:", error);
// //     });
// // }, []);
  
  
// //   return (
// //     <div>
// //       <button onClick={loginWithGoogle}>Google</button><br /><br />
// //       <button onClick={loginWithGitHub}>GitHub</button><br /><br />
// //     </div>
// //   )
// // }

// // export default GoogleLoginButton
// import React from 'react';
// import { Button } from '@mui/material';

// type Props = {
//   onGoogleLogIn: () => void;
//   onGithubLogIn: () => void;
// };

// const GoogleLoginButton: React.FC<Props> = ({ onGoogleLogIn, onGithubLogIn }) => {
//   return (
//     <div style={{ marginTop: '1rem' }}>
//       <Button variant="contained" onClick={onGoogleLogIn} style={{ marginRight: '0.5rem' }}>
//         התחברות עם Google
//       </Button>
//       <Button variant="contained" onClick={onGithubLogIn}>
//         התחברות עם GitHub
//       </Button>
//     </div>
//   );
// };

// export default GoogleLoginButton;
import React, { useState } from 'react';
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
