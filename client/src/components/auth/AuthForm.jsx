// src/components/auth/AuthForm.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const AuthForm = ({ 
  isLogin, 
  formData, 
  loading, 
  onSubmit, 
  onInputChange 
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(e);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    onInputChange(name, value);
  };

  return (
    <div className="d-flex justify-content-center align-items-center bg-secondary vh-100">
      <div className="bg-white p-4 rounded w-100" style={{ maxWidth: '400px' }}>
        <h2>{isLogin ? 'Login' : 'Register'}</h2>
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                <strong>Name</strong>
              </label>
              <input
                type="text"
                placeholder="Enter Name"
                className="form-control"
                name="name"
                value={formData.name || ''}
                onChange={handleChange}
                required
              />
            </div>
          )}
          
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              <strong>Email</strong>
            </label>
            <input
              type="email"
              placeholder="Enter Email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              <strong>Password</strong>
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              className="form-control"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          
          <button
            type="submit"
            className="btn btn-success w-100"
            disabled={loading}
          >
            {loading 
              ? (isLogin ? 'Logging in...' : 'Registering...') 
              : (isLogin ? 'Login' : 'Register')
            }
          </button>
          
          <p className="mt-3 text-center">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
          </p>
          
          <Link
            to={isLogin ? "/register" : "/login"}
            className="btn btn-outline-secondary w-100 text-decoration-none"
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </Link>
        </form>
      </div>
    </div>
  );
};

export default AuthForm;