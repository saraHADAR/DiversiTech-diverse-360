import React from 'react';
import SignUp from './components/SignUpForm';

export default function SignUpPage() {
  // פונקציה שתופעל כשנשלח הטופס
  const handleSignUp = (data: any) => {
    console.log('Form Data:', data);
    alert('הטופס נשלח! תבדקי את הקונסולה');
  };

  const handleGoogleSignIn = () => {
    alert('Google Sign In - תוסיפי כאן את הלוגיקה שלך');
  };

  const handleGithubSignIn = () => {
    alert('GitHub Sign In - תוסיפי כאן את הלוגיקה שלך');
  };

  return (
    <SignUp
      onSubmit={handleSignUp}
      onGoogleSignIn={handleGoogleSignIn}
      onGithubSignIn={handleGithubSignIn}
    />
  );
}
