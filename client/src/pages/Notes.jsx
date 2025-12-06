// src/pages/Notes.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { notesAPI } from '../services/api';
import Header from '../components/common/Header';
import NoteForm from '../components/notes/NoteForm';
import NotesGrid from '../components/notes/NotesGrid';
import WikipediaWidget from '../components/notes/WikipediaWidget';
import Loading from '../components/common/Loading';

const Notes = () => {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'General'
  });
  const [showWikiWidget, setShowWikiWidget] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (!userData || !token) {
      navigate('/login');
      return;
    }
    
    setUser(JSON.parse(userData));
    fetchNotes();
  }, [navigate]);

  const fetchNotes = async () => {
    try {
      const response = await notesAPI.getAll();
      if (response.data.success) {
        setNotes(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch notes:', error);
      if (error.response?.status === 401) handleLogout();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingNote) {
        await notesAPI.update(editingNote._id, formData);
        alert('Note updated!');
      } else {
        await notesAPI.create(formData);
        alert('Note created!');
      }
      setFormData({ title: '', content: '', category: 'General' });
      setShowForm(false);
      setEditingNote(null);
      fetchNotes();
    } catch (error) {
      console.error('Failed to save note:', error);
      alert('Failed to save note');
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setFormData({ 
      title: note.title, 
      content: note.content, 
      category: note.category 
    });
    setShowForm(true);
  };

  const handleDelete = async (noteId) => {
    if (window.confirm('Delete this note?')) {
      try {
        await notesAPI.delete(noteId);
        fetchNotes();
        alert('Note deleted!');
      } catch (error) {
        console.error('Failed to delete note:', error);
        alert('Failed to delete note');
      }
    }
  };

  const handleTogglePin = async (noteId) => {
    try {
      await notesAPI.togglePin(noteId);
      fetchNotes();
    } catch (error) {
      console.error('Failed to toggle pin:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingNote(null);
    setFormData({ title: '', content: '', category: 'General' });
  };

  const handleAddWikipediaToNote = (wikipediaContent) => {
    setFormData(prev => ({
      ...prev,
      content: prev.content + wikipediaContent
    }));
    if (!showForm) {
      setShowForm(true);
    }
  };

  if (!user) return <Loading />;

  return (
    <div className="min-vh-100 bg-light">
      <Header user={user} onLogout={handleLogout} />
      
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2>📝 My Notes</h2>
            <p className="text-muted">Welcome back, {user.name}!</p>
          </div>
          <div>
            <button 
              className="btn btn-primary me-2"
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? 'Cancel' : '+ New Note'}
            </button>
            <button 
              className="btn btn-outline-success me-2"
              onClick={() => setShowWikiWidget(!showWikiWidget)}
            >
              {showWikiWidget ? 'Hide' : '🌐 Wikipedia'}
            </button>

            <button 
              className="btn btn-outline-secondary"
              onClick={() => navigate('/home')}
            >
              🏠 Home
            </button>
          </div>
        </div>

        <div className="row">
          <div className={showWikiWidget ? 'col-md-8' : 'col-12'}>
            {showForm && (
              <NoteForm
                formData={formData}
                editingNote={editingNote}
                onSubmit={handleSubmit}
                onCancel={handleCancelForm}
                onFormDataChange={setFormData}
              />
            )}
            
            <NotesGrid
              notes={notes}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onTogglePin={handleTogglePin}
            />
          </div>
          
          {showWikiWidget && (
            <div className="col-md-4">
              <div className="sticky-top" style={{ top: '20px' }}>
                <WikipediaWidget onAddToNote={handleAddWikipediaToNote} />
              </div>
            </div>
          )}
        </div>


      </div>
    </div>
  );
};

export default Notes;