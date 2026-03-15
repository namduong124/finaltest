import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phoneNumber: { type: String },
    address: { type: String },
    dob: { type: Date },
    identity: { type: String },
    role: { type: String, enum: ['ADMIN', 'TEACHER', 'STUDENT'], default: 'TEACHER' },
    isDeleted: { type: Boolean, default: false }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;