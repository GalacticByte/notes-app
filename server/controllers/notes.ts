import { Request, Response, NextFunction } from 'express'
import Note from '../models/note.js'
import { components } from '../generated/schema.js'
import { toNoteResponse } from '../mappers/note.mapper.js'

// OpenAPI type aliases
type CreateNoteDto = components['schemas']['CreateNoteDto']
type UpdateNoteDto = components['schemas']['UpdateNoteDto']

export const getNotes = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 }).lean()
    res.json(notes.map(toNoteResponse))
  } catch (error) {
    console.error('GET_NOTES_ERROR:', error)
    next(error)
  }
}

export const updateNote = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params
    const body: UpdateNoteDto = req.body

    const updatedNote = await Note.findByIdAndUpdate(
      id,
      {
        title: body.title,
        content: body.content,
      },
      { new: true }, // Return the updated document
    )

    if (!updatedNote) {
      return res.status(404).end()
    }

    res.json(toNoteResponse(updatedNote))
  } catch (error) {
    console.error('UPDATE_NOTE_ERROR:', error)
    next(error)
  }
}

export const deleteNote = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params
    const deletedNote = await Note.findByIdAndDelete(id)

    if (!deletedNote) return res.status(404).json({ message: 'Note not found' })

    res.status(204).send()
  } catch (error) {
    console.error('DELETE_NOTE_ERROR:', error)
    next(error)
  }
}

export const createNote = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // TypeScript knows body has CreateNoteDto structure
    // Runtime validation was already performed by middleware in index.ts
    const body: CreateNoteDto = req.body

    const newNote = await Note.create({
      title: body.title,
      content: body.content,
    })

    res.status(201).json(toNoteResponse(newNote))
  } catch (error) {
    console.error('CREATE_NOTE_ERROR:', error)
    next(error)
  }
}

export const getNoteById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params
    const note = await Note.findById(id).lean()

    if (!note) return res.status(404).json({ message: 'Note not found' })

    res.json(toNoteResponse(note))
  } catch (error) {
    console.error('GET_NOTE_BY_ID_ERROR:', error)
    next(error)
  }
}
