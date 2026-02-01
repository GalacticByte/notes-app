import { components } from '../generated/schema.js'

// Types generated from OpenAPI
type NoteResponse = components['schemas']['NoteResponse']

// Database entity interface
interface NoteEntity {
  _id: string
  title: string
  content: string
  createdAt: Date
  updatedAt: Date
}

export const toNoteResponse = (note: NoteEntity): NoteResponse => ({
  id: note._id,
  title: note.title,
  content: note.content,
  createdAt: note.createdAt.toISOString(),
  updatedAt: note.updatedAt.toISOString(),
})
