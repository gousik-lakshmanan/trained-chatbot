import express from 'express';
import { Message } from '../controllers/chatbot.message.js';

const router = express.Router();

router.get("/message", (req, res) => {
    res.status(200).json({ message: "Chatbot API is active. Please send a POST request with JSON body { \"text\": \"your message\" } to chat." });
});

router.post("/message", Message)

export default router;