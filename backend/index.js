import dotenv from "dotenv";
dotenv.config();
import express from 'express'
import { connectDB } from './config/db.js'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import recipeRoutes from './routes/recipes.js'
import path from 'path'



const PORT = process.env.PORT || 5000


const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/recipes', recipeRoutes)

const __dirname = path.resolve();

if(process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '/frontend/dist')))
    app.get('/{*splat}', (req, res) => {
        res.sendFile(path.resolve(__dirname, 'frontend', 'dist', 'index.html'))
    })
}

app.listen(PORT, () => {
    connectDB()
    console.log(`Server started at port: ${PORT}`)
})
