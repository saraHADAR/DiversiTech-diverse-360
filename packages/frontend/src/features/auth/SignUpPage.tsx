import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import SignUpForm from './components/SignUpForm';
import { SignUpFormValues } from './authTypes';
import { useRegisterMutation, useLoginMutation } from './authApi';
import { setCredentials } from './authSlice';

export default function SignUpPage() {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [register] = useRegisterMutation();
  const [login] = useLoginMutation();

  const handleRegister = async (data: SignUpFormValues) => {
    try {
      setIsLoading(true);
      const registerResult = await register(data).unwrap();
      alert('ההרשמה בוצעה בהצלחה!');

      // התחברות אוטומטית אחרי ההרשמה
      const loginResult = await login({
        userName: data.email,
        password: data.password
      }).unwrap();

      // שמירת פרטי המשתמש והטוקן
      dispatch(setCredentials({
        user: loginResult.data.user,
        token: loginResult.data.token
      }));

      // ניווט לדף הבית
      navigate('/');
    } catch (error) {
      console.error('Registration failed:', error);
      alert('ההרשמה נכשלה. אנא נסה שוב.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      // כאן יבוא הקוד להתחברות עם גוגל
      alert('התחברות עם גוגל תתבצע בקרוב');
    } catch (error) {
      console.error('Google sign in failed:', error);
      alert('ההתחברות עם גוגל נכשלה');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGithubSignIn = async () => {
    try {
      setIsLoading(true);
      // כאן יבוא הקוד להתחברות עם גיטהאב
      alert('התחברות עם גיטהאב תתבצע בקרוב');
    } catch (error) {
      console.error('Github sign in failed:', error);
      alert('ההתחברות עם גיטהאב נכשלה');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SignUpForm
      onSubmit={handleRegister}
      onGoogleSignIn={handleGoogleSignIn}
      onGithubSignIn={handleGithubSignIn}
      isLoading={isLoading}
    />
  );
}
