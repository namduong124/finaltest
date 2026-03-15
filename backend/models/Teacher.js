import mongoose from 'mongoose';

const degreeSchema = new mongoose.Schema({
    type: { type: String },
    school: { type: String },
    major: { type: String },
    year: { type: Number },
    isGraduated: { type: Boolean, default: true }
});

const teacherSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    code: { type: String, required: true, unique: true },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    startDate: { type: Date, default: Date.now },
    teacherPositionsId: [{ type: mongoose.Schema.Types.ObjectId, ref: 'TeacherPosition' }],
    degrees: [degreeSchema]
}, { timestamps: true });

const Teacher = mongoose.model('Teacher', teacherSchema);
export default Teacher;