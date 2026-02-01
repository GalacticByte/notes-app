import { useMemo } from 'react'
import type { Note } from '../types'
import { useDebounce } from './useDebounce'

export const useFilteredNotes = (notes: Note[], searchTerm: string) => {
  // Debounce search term inside the hook to encapsulate search logic
  const debouncedSearchTerm = useDebounce(searchTerm, 300)

  return useMemo(() => {
    if (!debouncedSearchTerm) return notes

    const lowerTerm = debouncedSearchTerm.toLowerCase()

    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(lowerTerm) ||
        note.content.toLowerCase().includes(lowerTerm),
    )
  }, [notes, debouncedSearchTerm])
}
