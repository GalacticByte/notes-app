import { Router } from 'express'
import * as notesController from '../controllers/notes.js'

const router = Router()

// Paths must match those defined in openapi.yaml
router.get('/notes', notesController.getNotes)
router.post('/notes', notesController.createNote)
router.get('/notes/:id', notesController.getNoteById)
router.put('/notes/:id', notesController.updateNote)
router.delete('/notes/:id', notesController.deleteNote)

export default router
