// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { notesAPI } from '../services/api';
import Header from '../components/common/Header';
import StatsCard from '../components/common/StatsCard';
import Loading from '../components/common/Loading';
import WeatherWidget from '../components/external/WeatherWidget';



const Home = () => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ totalNotes: 0, pinnedNotes: 0, categories: 0 });
  const [recentNotes, setRecentNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState('Jakarta');
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (!userData || !token) {
      navigate('/login');
      return;
    }
    
    setUser(JSON.parse(userData));
    fetchDashboardData();
  }, [navigate]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await notesAPI.getAll();
      
      if (response.data.success) {
        const notes = response.data.data;
        const totalNotes = notes.length;
        const pinnedNotes = notes.filter(note => note.isPinned).length;
        const categories = [...new Set(notes.map(note => note.category))].length;
        
        setStats({ totalNotes, pinnedNotes, categories });
        setRecentNotes(notes.slice(0, 3));
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) return <Loading />;
  if (!user) return <Loading />;

  return (
    <div className="min-vh-100 bg-light">
      <Header user={user} onLogout={handleLogout} showHome={false} />
      
      <div className="container py-4">
        {/* Welcome Section with Weather */}
        <div className="row mb-4">
          <div className="col-md-8">
            <div className="bg-white rounded shadow-sm p-4">
              <h1 className="h3 mb-2">📊 Dashboard</h1>
              <p className="text-muted mb-0">Welcome back, {user.name}! Here's your personalized dashboard.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="bg-white rounded shadow-sm p-3">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Change city..."
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && fetchDashboardData()}
                />
                <button 
                  className="btn btn-primary"
                  onClick={fetchDashboardData}
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="row mb-4">
          <StatsCard 
            title="Total Notes" 
            value={stats.totalNotes} 
            icon="📝" 
            color="primary" 
          />
          <StatsCard 
            title="Pinned Notes" 
            value={stats.pinnedNotes} 
            icon="📌" 
            color="warning" 
          />
          <StatsCard 
            title="Categories" 
            value={stats.categories} 
            icon="📂" 
            color="success" 
          />
        </div>

        <div className="row">
          {/* Recent Notes + External Data */}
          <div className="col-lg-7 mb-4">
            <div className="row">
              <div className="col-12 mb-4">
                <div className="card shadow-sm">
                  <div className="card-header bg-white d-flex justify-content-between align-items-center py-3">
                    <h5 className="mb-0">📋 Your Recent Notes</h5>
                    <button 
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => navigate('/notes')}
                    >
                      View All
                    </button>
                  </div>
                  <div className="card-body">
                    {recentNotes.length === 0 ? (
                      <div className="text-center py-4">
                        <p className="text-muted mb-3">No notes yet</p>
                        <button 
                          className="btn btn-primary"
                          onClick={() => navigate('/notes')}
                        >
                          Create First Note
                        </button>
                      </div>
                    ) : (
                      <div className="list-group list-group-flush">
                        {recentNotes.map((note) => (
                          <div key={note._id} className="list-group-item px-0">
                            <div className="d-flex justify-content-between align-items-start">
                              <div className="flex-grow-1">
                                <h6 className="mb-1">{note.title}</h6>
                                <p className="text-muted small mb-1">
                                  {note.content.substring(0, 100)}...
                                </p>
                                <small className="text-muted">
                                  {new Date(note.createdAt).toLocaleDateString()} • {note.category}
                                </small>
                              </div>
                              {note.isPinned && <span className="text-warning ms-2">📌</span>}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>


            </div>
          </div>

          {/* Sidebar with Weather and Quick Actions */}
          <div className="col-lg-5">
            {/* Weather Widget with Forecast */}
            <div className="mb-4">
              <WeatherWidget city={city} />
            </div>

            {/* Quick Actions */}
            <div className="card shadow-sm mb-4">
              <div className="card-header bg-white py-3">
                <h5 className="mb-0">⚡ Quick Actions</h5>
              </div>
              <div className="card-body">
                <div className="d-grid gap-2">
                  <button 
                    className="btn btn-primary"
                    onClick={() => navigate('/notes')}
                  >
                    + New Note
                  </button>
                  <button 
                    className="btn btn-outline-secondary"
                    onClick={fetchDashboardData}
                  >
                    🔄 Refresh All
                  </button>

                </div>
              </div>
            </div>

            {/* User Profile */}
            <div className="card shadow-sm">
              <div className="card-body text-center">
                <div 
                  className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: '80px', height: '80px', fontSize: '2rem' }}
                >
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <h6 className="mb-1">{user.name}</h6>
                <p className="text-muted small mb-0">{user.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;