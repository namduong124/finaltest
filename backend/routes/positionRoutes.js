import express from 'express';
import TeacherPosition from '../models/TeacherPosition.js';

const router = express.Router();


router.get('/', async (req, res) => {
    try {
        const positions = await TeacherPosition.find({ isDeleted: false });
        res.json(positions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


router.post('/', async (req, res) => {
    try {
        const { name, code, des } = req.body;
        const existing = await TeacherPosition.findOne({ code });
        if (existing) return res.status(400).json({ message: "Mã vị trí đã tồn tại!" });
        const newPosition = new TeacherPosition({ name, code, des });
        await newPosition.save();
        res.status(201).json(newPosition);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

export default router;