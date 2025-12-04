const { User } = require('../models');
const { CustomException } = require('../utils');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
// const satelize = require('satelize'); // MENTOR: Comentamos para não quebrar no localhost
const { JWT_SECRET, NODE_ENV } = process.env;
const saltRounds = 10;

const authRegister = async (request, response) => {
    // MENTOR FIX: Adicionamos 'country' na desestruturação para aceitar o que vem do frontend
    const { username, email, phone, password, image, isSeller, description, country } = request.body;

    try {
        const hash = bcrypt.hashSync(password, saltRounds);
        
        // MENTOR FIX: Lógica simplificada para país.
        // Se o frontend mandou país, usa ele. Se não, usa "Brasil" como padrão.
        // Removemos a dependência do satelize/IP para evitar erro em localhost.
        const userCountry = country || "Brasil";
        
        const user = new User({
            username,
            email,
            password: hash,
            image, // Pode ser a URL ou null
            country: userCountry,
            description,
            isSeller,
            phone
        });
        await user.save();

        return response.status(201).send({
            error: false,
            message: 'Novo usuário criado com sucesso!'
        });
    }
    catch(error) { // MENTOR FIX: Capturando o objeto erro inteiro para debug
        console.log("Erro no Registro:", error); // Isso vai aparecer no terminal do servidor se der erro

        if(error.message && error.message.includes('E11000')) {
            return response.status(400).send({
                error: true,
                message: 'Este nome de usuário ou email já existe!'
            });
        }

        return response.status(500).send({
            error: true,
            message: 'Erro interno no servidor (Backend).'
        });
    }
}

const authLogin = async (request, response) => {
    const { username, password } = request.body;

    try {
        const user = await User.findOne({ username });
        if(!user) {
            throw CustomException('Usuário ou senha incorretos!', 404);
        }

        const match = bcrypt.compareSync(password, user.password);
        if(match) {
            const { password, ...data } = user._doc;

            const token = jwt.sign({
                _id: user._id,
                isSeller: user.isSeller
            }, JWT_SECRET, { expiresIn: '7 days' });

            const cookieConfig =  {
                httpOnly: true,
                // MENTOR FIX: SameSite 'lax' ou 'strict' é melhor para desenvolvimento local que 'none' sem https
                sameSite: 'lax', 
                secure: false, // Em localhost (http) secure deve ser false
                maxAge: 60 * 60 * 24 * 7 * 1000, // 7 days
                path: '/'
            }

            // Em produção com HTTPS, ajustamos as configs
            if (NODE_ENV === 'production') {
                cookieConfig.sameSite = 'none';
                cookieConfig.secure = true;
            }

            return response.cookie('accessToken', token, cookieConfig)
            .status(202).send({
                error: false,
                message: 'Login realizado!',
                user: data
            })
        }
        
        throw CustomException('Usuário ou senha incorretos!', 404);
    }
    catch({ message, status = 500 }) {
        return response.status(status).send({
            error: true,
            message
        })
    }
}

const authLogout = async (request, response) => {
    return response.clearCookie('accessToken', {
        sameSite: 'lax',
        secure: false
    })
    .send({
        error: false,
        message: 'Logout realizado!'
    });
}

const authStatus = async (request, response) => {
    try {
        if (!request.userID) {
             throw CustomException('Não autenticado', 401);
        }
        const user = await User.findOne({ _id: request.userID }).select('-password');

        if(!user) {
            throw CustomException('Usuário não encontrado!', 404);
        }

        return response.send({
            error: false,
            message: 'Sucesso!',
            user
        })
    }
    catch({message, status = 500}) {
        return response.status(status).send({
            error: true,
            message
        })
    }
}

module.exports = {
    authLogin,
    authLogout,
    authRegister,
    authStatus
}