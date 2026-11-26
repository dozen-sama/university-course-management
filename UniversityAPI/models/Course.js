// lab 8 nemelt 1: hicheeliin schema. data/courses.json-tei ijil talbaruud
// mongoose "Course" -> courses collection-toi holbogdono

const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true, min: 1 },
    code: { type: String, required: true, unique: true, trim: true }, // jishee n M.SW322
    name: { type: String, required: true, trim: true },
    credits: { type: Number, required: true, min: 1, max: 10 }, // validateCourse-tei ijil 1-10
    // holboosnii talbaruud: zaaval bish, null baij bolno
    departmentId: { type: Number, default: null },
    teacherId: { type: Number, default: null },
    roomId: { type: Number, default: null }
}, { timestamps: true });

module.exports = mongoose.model("Course", courseSchema);
