// lab 8 nemelt 1: bagshiin schema. data/teachers.json-tei ijil talbaruud
// mongoose "Teacher" -> teachers collection-toi holbogdono

const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true, min: 1 },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    departmentId: { type: Number, required: true } // bagsh zaaval neg tenhimd hariyalagdana
}, { timestamps: true });

module.exports = mongoose.model("Teacher", teacherSchema);
