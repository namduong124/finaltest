import express from 'express';
import Teacher from '../models/Teacher.js';
import User from '../models/User.js';

const router = express.Router();


router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const teachers = await Teacher.find({ isDeleted: false })
            .populate('userId')
            .populate('teacherPositionsId')
            .skip(skip)
            .limit(limit);
        const total = await Teacher.countDocuments({ isDeleted: false });
        res.json({
            data: teachers,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


router.post('/', async (req, res) => {
    try {
        const { name, email, phoneNumber, address, dob, teacherPositionsId, degrees } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "Email đã tồn tại!" });
        const newUser = new User({ name, email, phoneNumber, address, dob });
        await newUser.save();
        let randomCode;
        let isCodeUnique = false;
        while (!isCodeUnique) {
            randomCode = Math.floor(1000000000 + Math.random() * 9000000000).toString();
            const checkCode = await Teacher.findOne({ code: randomCode });
            if (!checkCode) isCodeUnique = true;
        }


        const newTeacher = new Teacher({
            userId: newUser._id,
            code: randomCode,
            teacherPositionsId,
            degrees
        });
        await newTeacher.save();

        res.status(201).json({ message: "Tạo giáo viên thành công!", data: newTeacher });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

export default router;