// app/models/note.ts
import mongoose from 'mongoose'

const noteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: true
  },
  category: {
    type: String,
    default: 'General'
  },
  isPinned: {
    type: Boolean,
    default: false
  },
  isPublic: {
    type: Boolean,
    default: false
  },
  author: {
    type: String,
    default: 'Anonymous'
  }
}, {
  timestamps: true
})

export const NoteModel = mongoose.model('Note', noteSchema)