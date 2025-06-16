import React from 'react';
import SignUp from './components/SignUpForm';
import { useRegisterMutation } from './authApi'
export default function SignUpPage() {
  const [register, { isLoading }] = useRegisterMutation();
  const handleSignUp = async (data: any) => {
    try {
      const response = await register(data).unwrap();
      console.log('📦 response.data:', response);
alert(`המשתמש ${response.data.firstName} נוצר בהצלחה`);

    } catch (error: any) {
      alert(`שגיאה: ${error?.data?.message || 'שגיאה כללית'}`);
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
