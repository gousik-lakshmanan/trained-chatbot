import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import dns from 'dns';
import cors from 'cors';
import chatbotRoutes from './routes/chatbot.route.js'

dotenv.config()
// Set DNS servers to Google's public DNS to resolve MongoDB Atlas SRV records
dns.setServers(['8.8.8.8', '8.8.4.4']);

const app = express()
app.use(express.json())
app.use(cors())  

const port = process.env.PORT || 3000

//database connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {console.log('Database connected')})
.catch((error) => {console.log('Database connection error:', error)})

app.use('/bot/v1', chatbotRoutes)

app.listen(port, () => {
    console.log(`App is listening on port ${port}`)
})