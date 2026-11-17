// control -oos umnu Course -n body shalgana

function validateCourse(req, res, next) {
    const {code, name, credits} = req.body || {};
    const errors = [];

    if (typeof code !== 'string' || code.trim() === '') {
        errors.push('code: Хоосон байна. string утга оруулна уу.');
    }
    if (typeof name !== 'string' || name.trim() ==='') {
        errors.push('name: Хоосон байна. string утга оруулна уу.');
    }
    if (!Number.isInteger(credits) || credits < 1 || credits > 10) {
        errors.push('credits: 1-10 хооронд бүхэл тоо байх ёстой');
    }
    if (errors.length > 0) {
        return res.status(400).json({message: 'Validation failed', errors});
    }
    next();
}
module.exports = validateCourse;
