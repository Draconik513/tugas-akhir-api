// src/components/notes/NoteCard.jsx
import React from 'react';

const NoteCard = ({ note, onEdit, onDelete, onTogglePin }) => {
  return (
    <div className={`card h-100 shadow-sm ${note.isPinned ? 'border-warning' : ''}`}>
      <div className="card-header d-flex justify-content-between align-items-center py-2">
        <span className="badge bg-secondary">{note.category}</span>
        <div>
          <button 
            className="btn btn-sm btn-outline-warning me-1" 
            onClick={() => onTogglePin(note._id)}
            title={note.isPinned ? "Unpin" : "Pin"}
          >
            {note.isPinned ? "📌" : "📍"}
          </button>
          <button 
            className="btn btn-sm btn-outline-primary me-1" 
            onClick={() => onEdit(note)}
          >
            ✏️
          </button>
          <button 
            className="btn btn-sm btn-outline-danger" 
            onClick={() => onDelete(note._id)}
          >
            🗑️
          </button>
        </div>
      </div>
      <div className="card-body">
        <h6 className="card-title fw-bold">{note.title}</h6>
        <p 
          className="card-text text-muted" 
          style={{ 
            whiteSpace: 'pre-wrap', 
            maxHeight: '120px', 
            overflow: 'hidden',
            fontSize: '0.9rem'
          }}
        >
          {note.content}
        </p>
      </div>
      <div className="card-footer bg-transparent">
        <small className="text-muted">
          Created: {new Date(note.createdAt).toLocaleDateString()}
        </small>
      </div>
    </div>
  );
};

export default NoteCard;