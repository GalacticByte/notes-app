import mongoose, { Schema } from 'mongoose'
import crypto from 'node:crypto'

export interface INote {
  _id?: string
  title: string
  content: string
  createdAt: Date
  updatedAt: Date
}

const NoteSchema = new Schema<INote>(
  {
    _id: {
      type: String,
      default: () => crypto.randomUUID(),
      immutable: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 200,
    },
    content: {
      type: String,
      required: false,
      trim: true,
      default: '',
    },
  },
  { timestamps: true, collection: 'notes' },
)

NoteSchema.index({ title: 'text', content: 'text' })
NoteSchema.index({ createdAt: -1 })

const Note = mongoose.model<INote>('Note', NoteSchema)
export default Note
