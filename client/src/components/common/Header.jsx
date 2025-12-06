// src/components/common/Header.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Header = ({ user, onLogout, showHome = true, showNotes = true }) => {
  const navigate = useNavigate();

  return (
    <header className="bg-dark text-white shadow-sm">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center py-3">
          <div className="d-flex align-items-center">
            <h4 className="mb-0">📒 NoteApp</h4>
            {user && (
              <span className="ms-3 text-muted">Welcome, {user.name}</span>
            )}
          </div>
          
          <div className="d-flex gap-2">
            {showHome && (
              <button 
                className="btn btn-outline-light btn-sm"
                onClick={() => navigate('/home')}
              >
                🏠 Home
              </button>
            )}
            {showNotes && (
              <button 
                className="btn btn-outline-light btn-sm"
                onClick={() => navigate('/notes')}
              >
                📝 Notes
              </button>
            )}
            {user && (
              <button 
                className="btn btn-outline-warning btn-sm"
                onClick={onLogout}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;