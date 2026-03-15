import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import teacherRoutes from './routes/teacherRoutes.js';
import positionRoutes from './routes/positionRoutes.js';


dotenv.config();
connectDB();

const app = express();
app.use(cors()); 
app.use(express.json());
app.use('/teachers', teacherRoutes);
app.use('/teacher-positions', positionRoutes);


app.get('/', (req, res) => {
    res.send('Server Node.js đang chạy ổn định...');
});
app.use((req, res) => {
    res.status(404).json({ message: 'Đường dẫn API không tồn tại!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại: http://localhost:${PORT}`);
});