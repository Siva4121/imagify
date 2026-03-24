import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import userRouter from './routers/userRoutes.js'
import imageRouter from './routers/imageRoutes.js'
import dns from 'dns';

dns.setServers(["1.1.1.1","8.8.8.8"]);

const PORT = process.env.PORT || 4000
const app = express()
app.use(express.json())
app.use(cors())
await connectDB()
app.use('/api/user', userRouter)
app.use('/api/image', imageRouter)
app.get('/', (req, res) => res.send('API Working fine'))
app.listen(PORT, () => console.log('Server running on port' + PORT));