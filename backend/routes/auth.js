import express from 'express'
import User from '../models/User.js';
import jwt from 'jsonwebtoken'
import { protect } from '../middleware/auth.js';

const router = express.Router()

router.post('/register', async (req, res) => {
    const { username, email, password } = req.body;

    try {
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Please fill all fields' })
        }
        const userExists = await User.findOne({ email })
        if (userExists) {
           return res.status(400).json({ message: 'User already exists' })
        }

        const user = await User.create({
            username,
            email,
            password
        })
        const token = generateToken(user._id)
        res.status(200).json({
            _id: user._id,
            username: user.username,
            email: user.email,
            token
        })
    } catch (err) {
        res.status(500).json({ message: 'Server Error' })
    }
})

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({email})
        if(!user || !(await user.matchPassword(password))) {
           return res.status(401).json({message: 'Invalid credientials'})
        }
        const token = generateToken(user._id)
        res.status(200).json({
            _id: user._id,
            email: user.email,
            username: user.username,
            token
        })
    } catch (err) {
        res.status(500).json({ message: 'Server Error' })
    }
})

router.get('/me', protect, async(req, res) => {
    return res.status(200).json(req.user)
})

const generateToken = (id) => {
    console.log("SIGNING WITH SECRET:", process.env.JWT_SECRET);
    return jwt.sign({id}, process.env.JWT_SECRET, { expiresIn: '7d' })
}


export default router;