// aldaa barih 

const HttpError = require('../utils/HttpError');

function errorHandler(err, req, res, next) {
    if(err instanceof HttpError) {
        return res.status(err.status).json({message: err.message});
    }
    if(err.type === 'entity.parse.failed') {
        return res.status(400).json({message: 'Ivalvid JSON body'});
    }
    // lab 8 nemelt 4: mongodb unique index davhardval E11000 aldaa ugnu -> 409 Conflict
    // err.keyValue jishee n { email: "saraa@example.com" } - ali talbar davhardsniig haruulna
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue || {})[0];
        return res.status(409).json({ success: false, message: `${field} давхардсан байна`, field });
    }
    // mongoose schema-giin shalgalt (required, min ...) unaval 500 bish 400 butsaana
    if (err.name === 'ValidationError') {
        return res.status(400).json({ success: false, message: err.message });
    }
    console.error(err); 
    res.status(500).json({message: 'Internal server error'});
}

module.exports = errorHandler;