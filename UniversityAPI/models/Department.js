// lab 8 nemelt 1: tenhimiin schema. data/departments.json-tei ijil talbaruud
// mongoose "Department" -> departments collection-toi holbogdono

const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true, min: 1 },
    code: { type: String, required: true, unique: true, trim: true }, // jishee n IT
    name: { type: String, required: true, trim: true }
}, { timestamps: true });

module.exports = mongoose.model("Department", departmentSchema);
