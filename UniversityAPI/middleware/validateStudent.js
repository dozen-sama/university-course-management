// controller-oos umnu Student-n body shalgana

function validateStudent(req, res, next) {
    const { code, firstName, lastName, email } = req.body || {};
    const errors = [];

    if (typeof code !== 'string' || code.trim() === '') {
        errors.push('code: Хоосон байна. string утга оруулна уу.');
    }
    if (typeof firstName !== 'string' || firstName.trim() === '') {
        errors.push('firstName: Хоосон байна. string утга оруулна уу.');
    }
    if (typeof lastName !== 'string' || lastName.trim() === '') {
        errors.push('lastName: Хоосон байна. string утга оруулна уу.');
    }
    if (typeof email !== 'string' || !email.includes('@')) {
        errors.push('email: Зөв email хаяг оруулна уу.');
    }
    if (errors.length > 0) {
        return res.status(400).json({ success: false, message: 'Validation failed', errors });
    }
    next();
}
module.exports = validateStudent;