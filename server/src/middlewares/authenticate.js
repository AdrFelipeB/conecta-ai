const jwt = require('jsonwebtoken');
// Se o seu utils/index.js estiver vazio, isso pode dar erro. 
// Vamos definir o erro aqui mesmo para evitar dependências quebradas.
const createError = (message, status) => {
    const error = new Error(message);
    error.status = status;
    return error;
};

const authenticate = (request, response, next) => {
    const { accessToken } = request.cookies;

    try {
        if (!accessToken) {
            return next(createError('Acesso negado! Faça login primeiro.', 401));
        }

        const verification = jwt.verify(accessToken, process.env.JWT_SECRET);
        if(verification) {
            request.userID = verification._id;
            request.isSeller = verification.isSeller;
            return next();
        }

        return next(createError('Token inválido!', 403));
    }
    catch(err) {
        return next(createError('Erro na autenticação!', 401));
    }
}

module.exports = authenticate;