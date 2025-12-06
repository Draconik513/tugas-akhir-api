// src/components/notes/NotesGrid.jsx
import React from 'react';
import NoteCard from './NoteCard';

const NotesGrid = ({ notes, onEdit, onDelete, onTogglePin }) => {
  if (notes.length === 0) {
    return (
      <div className="col-12 text-center py-5">
        <h4>No notes yet</h4>
        <p>Create your first note by clicking "New Note"</p>
      </div>
    );
  }

  return (
    <div className="row">
      {notes.map((note) => (
        <div key={note._id} className="col-md-6 col-lg-4 mb-3">
          <NoteCard 
            note={note}
            onEdit={onEdit}
            onDelete={onDelete}
            onTogglePin={onTogglePin}
          />
        </div>
      ))}
    </div>
  );
};

export default NotesGrid;