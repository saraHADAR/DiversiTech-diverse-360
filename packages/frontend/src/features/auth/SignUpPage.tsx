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

      alert(`ההרשמה בוצעה בהצלחה! ${registerResult.message}`);


      const loginResult = await login({
        userName: data.email,
        password: data.password
      }).unwrap();


      dispatch(setCredentials({
        user: loginResult.data.user,
        token: loginResult.data.token
      }));


      navigate('/');
    } catch (error) {
      console.error('Registration failed:', error);
      alert('ההרשמה נכשלה. אנא נסה שוב.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SignUpForm
      onSubmit={handleRegister}

      isLoading={isLoading}
    />
  );
}
