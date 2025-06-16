import React from 'react';
import SignUp from './components/SignUpForm';
import axios from 'axios';

export default function SignUpPage() {
  const handleSignUp = async (data: any) => {
    try {
      const response = await axios.post('http://localhost:3001/api/users', data);
      console.log('📦 response.data:', response.data);

alert(`המשתמש ${response.data.data.firstName} נוצר בהצלחה`);
    } catch (error: any) {
      if (error.response) {
        alert(`שגיאה: ${error.response.data.message}`);
      }
    }
  };

  const handleGoogleSignIn = () => {
    alert('עדיין לא עשינו חיבור עם גוגל');
  };

  const handleGithubSignIn = () => {
    alert('עדיין לא עשינו חיבור עם גיטהאב');
  };

  return (
    <SignUp
      onSubmit={handleSignUp}
      onGoogleSignIn={handleGoogleSignIn}
      onGithubSignIn={handleGithubSignIn}
    />
  );
}
