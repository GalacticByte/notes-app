import type { Note } from '../../types'
import styles from './Sidebar.module.css'

interface SidebarProps {
  notes: Note[]
  activeNoteId: string | null
  onNoteSelect: (id: string) => void
}

export const Sidebar = ({
  notes,
  activeNoteId,
  onNoteSelect,
}: SidebarProps) => {
  if (notes.length === 0) {
    return (
      <div
        className={styles.sidebar}
        style={{ padding: '1rem', color: 'var(--text-muted)' }}
      >
        <p>Brak notatek.</p>
      </div>
    )
  }

  return (
    <div className={styles.sidebar}>
      <ul className={styles.noteList}>
        {notes.map((note) => (
          <li key={note.id} className={styles.noteItem}>
            <button
              className={`${styles.noteButton} ${
                note.id === activeNoteId ? styles.active : ''
              }`}
              onClick={() => onNoteSelect(note.id)}
            >
              <h3 className={styles.noteTitle}>{note.title}</h3>
              <p className={styles.noteExcerpt}>
                {note.content || 'Brak treści...'}
              </p>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
