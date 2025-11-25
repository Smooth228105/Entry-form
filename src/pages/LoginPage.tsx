import { useCallback } from 'react';
import { AuthForm } from '../components/AuthForm';
import type { LoginResponse } from '../api/types';

export const LoginPage = () => {
  const handleLoginSuccess = useCallback((response: LoginResponse) => {
    console.log('Login successful:', response);
    // In a real app, you would redirect to the dashboard or home page
    // For example: navigate('/dashboard');
  }, []);

  return <AuthForm onSuccess={handleLoginSuccess} />;
};

export default LoginPage;
