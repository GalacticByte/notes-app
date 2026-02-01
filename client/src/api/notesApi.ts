import type { Note } from '../types'
import { client } from './client'

// Payloads for input data to avoid passing id, createdAt or updatedAt
export type CreateNotePayload = Omit<Note, 'id' | 'createdAt' | 'updatedAt'>
export type UpdateNotePayload = Partial<CreateNotePayload>

export const getAllNotes = async (): Promise<Note[]> => {
  const response = await client.get<Note[]>('/api/notes')
  return response.data
}

export const createNote = async (
  noteData: CreateNotePayload,
): Promise<Note> => {
  const response = await client.post<Note>('/api/notes', noteData)
  return response.data
}

export const getNoteById = async (id: string): Promise<Note> => {
  const response = await client.get<Note>(`/api/notes/${id}`)
  return response.data
}

export const updateNote = async (
  id: string,
  noteData: UpdateNotePayload,
): Promise<Note> => {
  const response = await client.put<Note>(`/api/notes/${id}`, noteData)
  return response.data
}

export const deleteNote = async (id: string): Promise<void> => {
  await client.delete(`/api/notes/${id}`)
}
