import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import SignUpForm from './components/SignUpForm';
import { SignUpFormValues } from './authTypes';
import { useRegisterMutation, useLoginMutation } from './authApi';
import { setCredentials } from './authSlice';

export default function SignUpPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [googleUser, setGoogleUser] = useState<any>(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [register] = useRegisterMutation();
  const [login] = useLoginMutation();

  useEffect(() => {
    // Check if we have Google user data from navigation
    if (location.state?.googleUser && location.state?.fromGoogle) {
      setGoogleUser(location.state.googleUser);
      console.log('🆕 Google user data received:', location.state.googleUser);
    }
  }, [location.state]);

  const handleRegister = async (data: SignUpFormValues) => {
    try {
      setIsLoading(true);
      
      if (googleUser) {
        // User came from Google - create account with Google data
        const registerData = {
          ...data,
          email: googleUser.email, // Use Google email
          firstName: googleUser.first_name || data.firstName,
          lastName: googleUser.last_name || data.lastName,
          googleId: googleUser.id
        };
        
        const registerResult = await register(registerData).unwrap();
        const loginResult = await login({
          userName: googleUser.email,
          password: data.password
        }).unwrap();
        
        dispatch(setCredentials({
          user: loginResult.data.user,
          token: loginResult.data.token
        }));
      } else {
        // Normal registration
        const registerResult = await register(data).unwrap();
        const loginResult = await login({
          userName: data.email,
          password: data.password
        }).unwrap();
        
        dispatch(setCredentials({
          user: loginResult.data.user,
          token: loginResult.data.token
        }));
      }
      
      navigate('/');
    } catch (error) {
      console.error('Registration failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SignUpForm
      onSubmit={handleRegister}
      isLoading={isLoading}
      googleUser={googleUser}
    />
  );
}
