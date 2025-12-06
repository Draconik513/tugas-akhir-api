// src/components/notes/NoteForm.jsx
import React, { useState } from 'react';
import { wikipediaAPI } from '../../services/api';

const NoteForm = ({ 
  formData, 
  editingNote, 
  onSubmit, 
  onCancel,
  onFormDataChange 
}) => {
  const [wikipediaResults, setWikipediaResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showWikiSuggestions, setShowWikiSuggestions] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(e);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    onFormDataChange({ ...formData, [name]: value });
  };

  const searchWikipedia = async (query) => {
    if (!query || query.length < 3) {
      setWikipediaResults([]);
      setShowWikiSuggestions(false);
      return;
    }

    setIsSearching(true);
    try {
      const response = await wikipediaAPI.search(query, 5);
      if (response.data.success) {
        setWikipediaResults(response.data.data.results || []);
        setShowWikiSuggestions(true);
      }
    } catch (error) {
      console.error('Wikipedia search failed:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const addWikipediaSummary = async (title) => {
    try {
      const response = await wikipediaAPI.getSummary(title);
      if (response.data.success) {
        const summary = response.data.data;
        const wikiContent = `\n\n📖 **${summary.title}**\n${summary.extract}\n\n🔗 [Read more](${summary.content_urls?.desktop?.page})`;
        onFormDataChange({ 
          ...formData, 
          content: formData.content + wikiContent 
        });
        setShowWikiSuggestions(false);
      }
    } catch (error) {
      console.error('Failed to get Wikipedia summary:', error);
      alert('Failed to get Wikipedia summary');
    }
  };

  const handleTitleChange = (e) => {
    const value = e.target.value;
    handleChange(e);
    searchWikipedia(value);
  };

  return (
    <div className="card mb-4">
      <div className="card-header">
        <h5>{editingNote ? "Edit Note" : "Create New Note"}</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3 position-relative">
            <label className="form-label">Title</label>
            <input 
              type="text" 
              className="form-control" 
              name="title"
              value={formData.title}
              onChange={handleTitleChange}
              placeholder="Type a topic to get Wikipedia suggestions..."
              required 
            />
            {isSearching && (
              <div className="position-absolute top-100 start-0 w-100 bg-light p-2 border rounded mt-1">
                <small className="text-muted">🔍 Searching Wikipedia...</small>
              </div>
            )}
            {showWikiSuggestions && wikipediaResults.length > 0 && (
              <div className="position-absolute top-100 start-0 w-100 bg-white border rounded shadow-sm mt-1 z-3">
                <div className="p-2 border-bottom bg-light">
                  <small className="text-muted fw-bold">📖 Wikipedia Suggestions:</small>
                </div>
                {wikipediaResults.map((result, index) => (
                  <div 
                    key={index}
                    className="p-2 border-bottom cursor-pointer hover-bg-light"
                    style={{ cursor: 'pointer' }}
                    onClick={() => addWikipediaSummary(result.title)}
                  >
                    <div className="fw-bold text-primary">{result.title}</div>
                    <small className="text-muted">{result.snippet}</small>
                  </div>
                ))}
                <div className="p-2 text-center">
                  <small className="text-muted">Click any suggestion to add summary to your note</small>
                </div>
              </div>
            )}
          </div>
          <div className="mb-3">
            <label className="form-label">Category</label>
            <select 
              className="form-control" 
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="General">General</option>
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Ideas">Ideas</option>
              <option value="Study">Study</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Content</label>
            <textarea 
              className="form-control" 
              rows="6" 
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Start typing your note... Wikipedia summaries will be added here automatically when you select suggestions above."
              required 
            />
            <small className="text-muted">💡 Tip: Type a topic in the title field to get Wikipedia suggestions that will be automatically added here!</small>
          </div>
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-success">
              {editingNote ? "Update Note" : "Create Note"}
            </button>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteForm;