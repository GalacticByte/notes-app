import mongoose from 'mongoose'

const connectDB = async (): Promise<void> => {
  try {
    mongoose.set('strictQuery', false)
    const connect = await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/notes',
    )
    console.log(`MongoDB Connected: ${connect.connection.host}`)
  } catch (error) {
    console.error(
      `Error connecting to DB: ${error instanceof Error ? error.message : String(error)}`,
    )
    process.exit(1)
  }
}

export default connectDB
