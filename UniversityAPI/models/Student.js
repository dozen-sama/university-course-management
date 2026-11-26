// oyutnii schema. ali talbar ymar turultei, zaaval baih eseh-g todorhoilno.
// mongoose "Student" neriig jijig useg bolgood olon too bolgodog tul students collection-toi holbogdono.

const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    id: {type: Number, required: true, unique: true, min: 1 }, // 1-ees baga bolhgui davhardahgui
    code: { type: String, required: true, unique: true, trim: true}, //trim: ehnii bolon suulin hooson zaig arilgana
    firstName: { type: String, required: true, trim: true},
    lastName: { type: String, required: true, trim: true},
    email: { type: String, required: true, unique: true, lowercase: true, trim: true}
}, { timestamps: true}); //createAt, updateAt auto nemegdene
module.exports = mongoose.model("Student", studentSchema);