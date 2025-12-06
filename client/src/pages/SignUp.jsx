// src/pages/SignUp.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import AuthForm from '../components/auth/AuthForm';

function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await authAPI.register({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      if (result.data.success) {
        localStorage.setItem('token', result.data.data.token);
        localStorage.setItem('user', JSON.stringify(result.data.data.user));
        alert('Registration successful!');
        navigate('/home');
      }
    } catch (err) {
      console.error('Registration error:', err);
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      isLogin={false}
      formData={formData}
      loading={loading}
      onSubmit={handleSubmit}
      onInputChange={handleInputChange}
    />
  );
}

export default Signup;