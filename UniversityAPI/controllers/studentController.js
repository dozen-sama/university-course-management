// oyutnii CRUD. json failiin orond mongodb-ees Student model-oor unshij bichne
const Student = require("../models/Student");

// regex-d tusgai utgatai temdegtuudiig (. * + ? ...) engiin temdegt bolgono.
// ugui bol ?search=a.b gej haihad "." n "durin temdegt" gej oilgogdono
function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// buh oyutan, id-aar ni erembelne
// lab 8 nemelt 2: ?search=болор -> firstName, lastName, code talbart haina (tom jijig useg ylgahgui)
// lab 8 nemelt 3: ?page=1&limit=5 -> huudaslaj butsaana. page, limit ireegui bol buhniig n butsaana
async function getAllStudents(req, res, next) {
    try {
        const { search, page, limit } = req.query;

        // haih nuhtsul. $or: 3 talbariin ali neg n taarval bolno. $options 'i': tom jijig useg ylgahgui
        const filter = {};
        if (search) {
            const pattern = escapeRegex(search.trim());
            filter.$or = [
                { firstName: { $regex: pattern, $options: 'i' } },
                { lastName: { $regex: pattern, $options: 'i' } },
                { code: { $regex: pattern, $options: 'i' } }
            ];
        }

        // pagination baihgui bol umnuhtei adilhan buh oyutniig butsaana (frontend ene helbereer ashigladag)
        if (page === undefined && limit === undefined) {
            const students = await Student.find(filter).sort({ id: 1 });
            return res.json({ success: true, data: students });
        }

        const pageNum = Number(page ?? 1);
        const limitNum = Number(limit ?? 5);
        if (!Number.isInteger(pageNum) || pageNum <= 0 || !Number.isInteger(limitNum) || limitNum <= 0 || limitNum > 100)
            return res.status(400).json({ success: false, message: "page эерэг бүхэл тоо, limit 1-100 хооронд байх ёстой" });

        // skip: umnuh huudsuudiin oyutniig algasna. jishee n page=2, limit=5 bol ehnii 5-g algasna
        const [students, total] = await Promise.all([
            Student.find(filter).sort({ id: 1 }).skip((pageNum - 1) * limitNum).limit(limitNum),
            Student.countDocuments(filter)
        ]);
        res.json({
            success: true,
            data: students,
            pagination: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) }
        });
    } catch (err) { next(err); }
}

// id-aar neg oyutan
async function getStudentById(req, res, next) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0)
            return res.status(400).json({ success: false, message: "ID эерэг бүхэл тоо байх ёстой" });
        const student = await Student.findOne({ id });
        if (!student) return res.status(404).json({ success: false, message: "Оюутан олдсонгүй" });
        res.json({ success: true, data: student });
    } catch (err) { next(err); }
}

// shine oyutan. id-g server uusgene: hamgiin ih id + 1
async function createStudent(req, res, next) {
    try {
        const last = await Student.findOne().sort({ id: -1 });
        const nextId = last ? last.id + 1 : 1;
        const student = await Student.create({
            id: nextId,
            code: req.body.code,
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email
        });
        res.status(201).json({ success: true, data: student });
    } catch (err) { next(err); }
}

// oyutnii medeelel zasah
async function updateStudent(req, res, next) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0)
            return res.status(400).json({ success: false, message: "ID эерэг бүхэл тоо байх ёстой" });
        const student = await Student.findOneAndUpdate(
            { id },
            {
                code: req.body.code,
                firstName: req.body.firstName,
                lastName: req.body.lastName,
                email: req.body.email
            },
            { returnDocument: "after", runValidators: true }
        );
        if (!student) return res.status(404).json({ success: false, message: "Оюутан олдсонгүй" });
        res.json({ success: true, data: student });
    } catch (err) { next(err); }
}

// oyutan ustgah
async function deleteStudent(req, res, next) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0)
            return res.status(400).json({ success: false, message: "ID эерэг бүхэл тоо байх ёстой" });
        const student = await Student.findOneAndDelete({ id });
        if (!student) return res.status(404).json({ success: false, message: "Оюутан олдсонгүй" });
        res.json({ success: true, message: "Оюутан устгагдлаа" });
    } catch (err) { next(err); }
}

module.exports = {
    getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent
};