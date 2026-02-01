import { useState, useMemo } from 'react'
import { marked } from 'marked'
import DOMPurify from 'dompurify'

import { Button } from '../../components/Button/Button'
import { Input } from '../../components/Input/Input'
import { Textarea } from '../../components/Textarea/Textarea'
import { Modal } from '../../components/Modal/Modal'
import { usePdfExport } from '../../hooks/usePdfExport'
import styles from './Editor.module.css'
import type { Note } from '../../types'
import { logError } from '../../lib/logger'

interface EditorProps {
  activeNote: Note | undefined
  onSave: (id: string, title: string, content: string) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export const Editor = ({ activeNote, onSave, onDelete }: EditorProps) => {
  // Initialize state from props. The component remounts on note change due to key={id} in parent, so useEffect is not needed.
  const [title, setTitle] = useState(activeNote?.title || '')
  const [content, setContent] = useState(activeNote?.content || '')
  const [mode, setMode] = useState<'edit' | 'preview'>('edit')
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const { exportToPDF } = usePdfExport()
  const [saving, setSaving] = useState(false)

  const previewHtml = useMemo(() => {
    const raw = marked.parse(content, { async: false })
    return DOMPurify.sanitize(raw)
  }, [content])

  const isDirty =
    !!activeNote &&
    (title !== activeNote.title || content !== activeNote.content)

  const handleSave = async () => {
    if (!activeNote) return

    setSaving(true)
    try {
      await onSave(activeNote.id, title, content)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = () => {
    if (activeNote) {
      setIsDeleteModalOpen(true)
    }
  }

  const confirmDelete = async () => {
    if (activeNote) {
      await onDelete(activeNote.id)
      setIsDeleteModalOpen(false)
    }
  }

  const handleExportPdf = async () => {
    if (!title && !content) return

    // 1. Convert Markdown to HTML
    const html = marked.parse(content, { async: false })
    try {
      await exportToPDF(title, html)
    } catch (error) {
      logError(error, { context: 'handleExportPdf' })
      alert('Wystąpił błąd podczas generowania pliku PDF.')
    }
  }

  if (!activeNote) {
    return (
      <div className={styles.emptyState}>
        <p>Wybierz notatkę z listy lub utwórz nową.</p>
      </div>
    )
  }

  return (
    <div className={styles.editorContainer}>
      <div className={styles.toolbar}>
        <div className={styles.titleInputWrapper}>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Tytuł notatki"
          />
        </div>

        <div className={styles.modeSwitch}>
          <button
            className={`${styles.switchBtn} ${mode === 'edit' ? styles.active : ''}`}
            onClick={() => setMode('edit')}
          >
            Edycja
          </button>
          <button
            className={`${styles.switchBtn} ${mode === 'preview' ? styles.active : ''}`}
            onClick={() => setMode('preview')}
          >
            Podgląd
          </button>
        </div>

        <div className={styles.actions}>
          <Button onClick={handleSave} disabled={!isDirty || saving}>
            {saving ? 'Zapisywanie…' : 'Zapisz'}
          </Button>
          <Button variant="secondary" onClick={handleExportPdf}>
            PDF
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Usuń
          </Button>
        </div>
      </div>

      <div className={styles.workspace}>
        <div className={styles.workspaceTitleInput}>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Tytuł notatki"
          />
        </div>

        {mode === 'edit' ? (
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Treść notatki (Markdown)..."
          />
        ) : (
          <div
            className={styles.preview}
            dangerouslySetInnerHTML={{ __html: previewHtml }}
          />
        )}
      </div>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Usuń notatkę"
        actions={
          <>
            <Button
              variant="secondary"
              onClick={() => setIsDeleteModalOpen(false)}
            >
              Anuluj
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              Usuń
            </Button>
          </>
        }
      >
        <p>
          Czy na pewno chcesz usunąć notatkę{' '}
          <strong>{activeNote.title || 'Bez tytułu'}</strong>?
          <br />
          Tej operacji nie można cofnąć.
        </p>
      </Modal>
    </div>
  )
}
