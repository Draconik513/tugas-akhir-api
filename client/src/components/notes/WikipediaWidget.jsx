// src/components/notes/WikipediaWidget.jsx
import React, { useState } from 'react';
import { wikipediaAPI } from '../../services/api';

const WikipediaWidget = ({ onAddToNote }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [randomArticle, setRandomArticle] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    try {
      console.log('Searching Wikipedia for:', searchQuery);
      const response = await wikipediaAPI.search(searchQuery, 8);
      
      if (response.data.success) {
        const results = response.data.data.results || [];
        setSearchResults(results);
        console.log('Search results:', results.length, 'articles found');
        
        if (results.length === 0) {
          alert('No articles found for your search. Try different keywords.');
        }
      } else {
        console.error('Search failed:', response.data.message);
        alert(`Search failed: ${response.data.message || 'Unknown error'}`);
        setSearchResults([]);
      }
    } catch (error) {
      console.error('Search error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Network error';
      alert(`Failed to search Wikipedia: ${errorMessage}`);
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetSummary = async (title) => {
    setIsLoading(true);
    try {
      console.log('Getting summary for:', title);
      const response = await wikipediaAPI.getSummary(title);
      
      if (response.data.success) {
        setSelectedArticle(response.data.data);
        console.log('Summary loaded successfully for:', title);
      } else {
        console.error('Summary failed:', response.data.message);
        alert(`Failed to get summary: ${response.data.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Summary error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Network error';
      alert(`Failed to get article summary: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetRandom = async () => {
    setIsLoading(true);
    try {
      console.log('Getting random Wikipedia article...');
      const response = await wikipediaAPI.getRandom();
      
      if (response.data.success) {
        setRandomArticle(response.data.data);
        console.log('Random article loaded:', response.data.data.title);
      } else {
        console.error('Random article failed:', response.data.message);
        alert(`Failed to get random article: ${response.data.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Random article error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Network error';
      alert(`Failed to get random article: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const addToNote = (article) => {
    const content = `📖 **${article.title}**\n\n${article.extract}\n\n🔗 [Read more](${article.content_urls?.desktop?.page})\n\n---\n\n`;
    onAddToNote(content);
    setSelectedArticle(null);
  };

  return (
    <div className="card">
      <div className="card-header bg-primary text-white">
        <h6 className="mb-0">🌐 Wikipedia Integration</h6>
      </div>
      <div className="card-body">
        {/* Search Form */}
        <form onSubmit={handleSearch} className="mb-3">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Search Wikipedia..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button 
              type="submit" 
              className="btn btn-outline-primary"
              disabled={isLoading}
            >
              {isLoading ? '🔄' : '🔍'}
            </button>
          </div>
        </form>

        {/* Random Article Button */}
        <div className="mb-3">
          <button 
            className="btn btn-outline-info btn-sm"
            onClick={handleGetRandom}
            disabled={isLoading}
          >
            🎲 Random Article
          </button>
        </div>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="mb-3">
            <h6>Search Results:</h6>
            <div className="list-group">
              {searchResults.map((result, index) => (
                <button
                  key={index}
                  className="list-group-item list-group-item-action"
                  onClick={() => handleGetSummary(result.title)}
                >
                  <div className="fw-bold">{result.title}</div>
                  <small className="text-muted">{result.snippet}</small>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Random Article Display */}
        {randomArticle && (
          <div className="mb-3">
            <h6>Random Article:</h6>
            <div className="card">
              <div className="card-body">
                <h6 className="card-title">{randomArticle.title}</h6>
                <p className="card-text">{randomArticle.extract?.substring(0, 200)}...</p>
                <button 
                  className="btn btn-success btn-sm"
                  onClick={() => addToNote(randomArticle)}
                >
                  ➕ Add to Note
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Selected Article */}
        {selectedArticle && (
          <div className="mb-3">
            <h6>Article Summary:</h6>
            <div className="card">
              <div className="card-body">
                <h6 className="card-title">{selectedArticle.title}</h6>
                <p className="card-text">{selectedArticle.extract}</p>
                <div className="d-flex gap-2">
                  <button 
                    className="btn btn-success btn-sm"
                    onClick={() => addToNote(selectedArticle)}
                  >
                    ➕ Add to Note
                  </button>
                  <a 
                    href={selectedArticle.content_urls?.desktop?.page}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-primary btn-sm"
                  >
                    🔗 Read Full Article
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {isLoading && (
          <div className="text-center">
            <div className="spinner-border spinner-border-sm" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <div>Loading...</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WikipediaWidget;