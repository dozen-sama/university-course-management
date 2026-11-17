// aldaa barih 

const HttpError = require('../utils/HttpError');

function errorHandler(err, req, res, next) {
    if(err instanceof HttpError) {
        return res.status(err.status).json({message: err.message});
    }
    if(err.type === 'entity.parse.failed') {
        return res.status(400).json({message: 'Ivalvid JSON body'});
    }
    console.error(err); 
    res.status(500).json({message: 'Internal server error'});
}

module.exports = errorHandler;