import { useState, useMemo } from 'react'
import { Sidebar } from './features/Sidebar/Sidebar'
import { Editor } from './features/Editor/Editor'
import './styles/globals.css'
import { Button } from './components/Button/Button'
import { Input } from './components/Input/Input'
import './App.css'
import {
  useNotes,
  useCreateNote,
  useUpdateNote,
  useDeleteNote,
} from './hooks/useNotesQueries'
import { getErrorMessage } from './lib/logger'
import { Toast, type ToastMessage } from './components/Toast/Toast'
import { ErrorBoundary } from './components/ErrorBoundary/ErrorBoundary'
import { useFilteredNotes } from './hooks/useFilteredNotes'

function App() {
  const { data: notes = [], isLoading, error } = useNotes()
  const createNoteMutation = useCreateNote()
  const updateNoteMutation = useUpdateNote()
  const deleteNoteMutation = useDeleteNote()

  const [activeNoteId, setActiveNoteId] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [newNoteTitle, setNewNoteTitle] = useState('')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [toast, setToast] = useState<ToastMessage | null>(null)

  const showToast = (message: string, type: 'success' | 'error' = 'error') => {
    setToast({ message, type })
  }

  // Custom hook handles debouncing and filtering logic
  const filteredNotes = useFilteredNotes(notes, searchTerm)

  const handleAddNote = async () => {
    if (!newNoteTitle.trim()) return

    try {
      const newNote = await createNoteMutation.mutateAsync({
        title: newNoteTitle,
        content: '',
      })
      setActiveNoteId(newNote.id)
      setNewNoteTitle('')
      showToast('Notatka została dodana.', 'success')
    } catch {
      // Error is logged in the hook
      showToast('Nie udało się dodać notatki.')
    }
  }

  const handleSaveNote = async (id: string, title: string, content: string) => {
    try {
      await updateNoteMutation.mutateAsync({ id, data: { title, content } })
      showToast('Zapisano zmiany.', 'success')
    } catch {
      showToast('Nie udało się zapisać notatki.')
    }
  }

  const handleDeleteNote = async (id: string) => {
    try {
      await deleteNoteMutation.mutateAsync(id)
      setActiveNoteId(null)
      showToast('Notatka usunięta.', 'success')
    } catch {
      showToast('Nie udało się usunąć notatki.')
    }
  }

  const activeNote = useMemo(
    () => notes.find((note) => note.id === activeNoteId),
    [notes, activeNoteId],
  )

  const handleNoteSelect = (id: string) => {
    setActiveNoteId(id)
    // Close sidebar on mobile after selection
    if (globalThis.innerWidth < 992) {
      setIsSidebarOpen(false)
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <button
              className={`menu-button ${isSidebarOpen ? 'is-open' : ''}`}
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              aria-label="Toggle sidebar"
              aria-expanded={isSidebarOpen}
            >
              <span className="menu-button-bar"></span>
              <span className="menu-button-bar"></span>
              <span className="menu-button-bar"></span>
            </button>
            <h1 className="app-title">Notatnik</h1>
          </div>
          <div className="header-center">
            <Input
              type="text"
              placeholder="Tytuł nowej notatki..."
              value={newNoteTitle}
              onChange={(e) => setNewNoteTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
            />
            <Button onClick={handleAddNote}>Dodaj notatkę</Button>
          </div>
          <div className="header-right">
            <Input
              type="text"
              placeholder="Szukaj notatki..."
              className="search-input"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      <div className="main-layout">
        <div className={`sidebar-wrapper ${isSidebarOpen ? 'is-open' : ''}`}>
          <Sidebar
            notes={filteredNotes}
            activeNoteId={activeNoteId}
            onNoteSelect={handleNoteSelect}
          />
        </div>
        <main className="editor-area">
          {isLoading && <p className="loading">Ładowanie...</p>}
          {error && (
            <p className="error">
              Błąd: {getErrorMessage(error) || 'Nie udało się pobrać notatek.'}
            </p>
          )}
          {!isLoading && !error && (
            <ErrorBoundary key={activeNote?.id ?? 'boundary'}>
              <Editor
                key={activeNote?.id ?? 'placeholder'}
                activeNote={activeNote}
                onSave={handleSaveNote}
                onDelete={handleDeleteNote}
              />
            </ErrorBoundary>
          )}
        </main>
      </div>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}

export default App
