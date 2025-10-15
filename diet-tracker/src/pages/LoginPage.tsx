// src/pages/LoginPage.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // TODO: Integrate with Google Login
    // For now, we'll just navigate to the dashboard
    navigate('/dashboard');
  };

  return (
    <div>
      <h1>Login</h1>
      <p>This is a fake login page. Click the button below to continue.</p>
      <button onClick={handleLogin}>Login</button>
      {/* TODO: Add a more visually appealing login form */}
    </div>
  );
};

export default LoginPage;
