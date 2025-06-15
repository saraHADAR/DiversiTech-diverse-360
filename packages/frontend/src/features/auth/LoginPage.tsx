// import React from 'react';
// import LogInForm from './components/LogInForm';
// import {useState,useEffect} from 'react'
// import { auth, googleProvider, githubProvider } from "./components/firebase";
// import { signInWithPopup } from "firebase/auth";
// import { signInWithRedirect, getRedirectResult } from "firebase/auth";

// export default function LogInPage() {
//       const [loading, setLoading] = useState(false);

//   // פונקציה שתופעל כשנשלח הטופס
//   const handleLogIn = (data: any) => {
//     console.log('Form Data:', data);
//     alert('הטופס נשלח! תבדקי את הקונסולה');

//   };

//   const handleGoogleLogIn = async () => {
//       try {
//       setLoading(true);
//       const result = await signInWithPopup(auth, googleProvider);
//       const user = result.user;
//       console.log('Google login success:', user);
//       alert(`ברוכה הבאה ${user.displayName || user.email}`);
//     } catch (error: any) {
//       console.error('Google login error:', error);
//       alert('שגיאה בהתחברות עם Google');
//     } finally {
//       setLoading(false);
//     }
//   };

//    const handleGithubLogIn = async () => {
//       alert('git hub Sign In - תוסיפי כאן את הלוגיקה שלך');
//     try {
//       setLoading(true);
//       const result = await signInWithPopup(auth, githubProvider);
//       const user = result.user;
//       console.log('GitHub login success:', user);
//       alert(`ברוכה הבאה ${user.displayName || user.email}`);
//     } catch (error: any) {
//       console.error('GitHub login error:', error);
//       alert('שגיאה בהתחברות עם GitHub');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return <>
//     <LogInForm 
//       onSubmit={handleLogIn}
//       onGoogleLogIn={handleGoogleLogIn}
//       onGithubLogIn={handleGithubLogIn}/>
//   </>
// }
import React, { useState } from 'react';
import LogInForm from './components/LogInForm';
import {
  auth,
  googleProvider,
  githubProvider,
  // facebookProvider אם תשתמשי בו בהמשך
} from "./components/firebase";
//  import { signInWithPopup } from "firebase/auth";

export default function LogInPage() {
  const [loading, setLoading] = useState(false);

  const handleLogIn = (data: any) => {
    console.log('Form Data:', data);
    alert('הטופס נשלח! תבדקי את הקונסולה');
  };

  // const handleGoogleLogIn = async () => {
  //   setLoading(true);
  //   try {
  //     const result = await signInWithPopup(auth, googleProvider);
  //     const user = result.user;
  //     console.log('התחברות עם Google הצליחה:', user);
  //     alert(`ברוכה הבאה ${user.displayName || 'משתמשת'}`);
  //   } catch (error) {
  //     console.error('שגיאה בהתחברות עם Google:', error);
  //     alert('שגיאה בהתחברות עם Google – ראו קונסולה');
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const handleGithubLogIn = async () => {
  //   setLoading(true);
  //   try {
  //     const result = await signInWithPopup(auth, githubProvider);
  //     const user = result.user;
  //     console.log('התחברות עם GitHub הצליחה:', user);
  //     alert(`ברוכה הבאה ${user.displayName || 'משתמשת'}`);
  //   } catch (error) {
  //     console.error('שגיאה בהתחברות עם GitHub:', error);
  //     alert('שגיאה בהתחברות עם GitHub – ראו קונסולה');
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  return (
    <>
      {/* <LogInForm
        onSubmit={handleLogIn}
        // onGoogleLogIn={handleGoogleLogIn}
        // onGithubLogIn={handleGithubLogIn}
      /> */}
    </>
  );
}
