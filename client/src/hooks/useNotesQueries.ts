import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getAllNotes,
  createNote,
  updateNote,
  deleteNote,
  type CreateNotePayload,
  type UpdateNotePayload,
} from '../api/notesApi'
import { logError } from '../lib/logger'

// Cache key for notes
const NOTES_KEY = ['notes']

export const useNotes = () => {
  return useQuery({
    queryKey: NOTES_KEY,
    queryFn: getAllNotes,
  })
}

export const useCreateNote = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (newNote: CreateNotePayload) => createNote(newNote),
    onSuccess: () => {
      // Refresh notes list after success
      queryClient.invalidateQueries({ queryKey: NOTES_KEY })
    },
    onError: (error, variables) => {
      logError(error, { context: 'useCreateNote', variables })
    },
  })
}

export const useUpdateNote = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateNotePayload }) =>
      updateNote(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: NOTES_KEY })
    },
    onError: (error, variables) => {
      logError(error, { context: 'useUpdateNote', variables })
    },
  })
}

export const useDeleteNote = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteNote(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: NOTES_KEY })
    },
    onError: (error, id) => {
      logError(error, { context: 'useDeleteNote', id })
    },
  })
}
