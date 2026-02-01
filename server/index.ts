import path from 'node:path'
import { fileURLToPath } from 'node:url'
import dotenv from 'dotenv'
import express, { Express } from 'express'
import cors from 'cors'
import morgan from 'morgan'
import swaggerUi from 'swagger-ui-express'
import YAML from 'yamljs'
import * as OpenApiValidator from 'express-openapi-validator'
import connectDB from './config/db.js'
import notesRoutes from './routes/notes.js'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app: Express = express()
const PORT = process.env.PORT || 8071

app.use(morgan('combined'))
app.use(express.json())
app.use(cors())

const openApiPath = path.join(process.cwd(), '../openapi.yaml')

// --- API Documentation (Development only) ---
if (process.env.NODE_ENV !== 'production') {
  const swaggerDocument = YAML.load(openApiPath)
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))
}

// --- Database Connection ---
connectDB()

// --- API Routes & Validation ---
const API_PREFIX = '/api'

app.use(
  OpenApiValidator.middleware({
    apiSpec: openApiPath,
    validateRequests: true,
    validateResponses: true,
    ignorePaths: (p: string) => !p.startsWith(API_PREFIX),
  }),
)

app.use(API_PREFIX, notesRoutes)

// --- Frontend Hosting (Production only) ---
if (process.env.NODE_ENV === 'production') {
  const publicPath = path.join(__dirname, 'public')
  app.use(express.static(publicPath))
  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(publicPath, 'index.html'))
  })
}

app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction,
  ) => {
    if (err.status && err.errors) {
      // OpenAPI validation error
      return res.status(err.status).json({
        message: err.message,
        errors: err.errors,
      })
    }

    console.error(err)

    return res.status(500).json({
      message: 'Internal Server Error',
    })
  },
)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
