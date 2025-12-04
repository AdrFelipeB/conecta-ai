const { Gig } = require('../models');

// Função auxiliar de erro simples
const createError = (status, message) => {
    const err = new Error();
    err.status = status;
    err.message = message;
    return err;
};

const createGig = async (request, response, next) => {
    try {
        if (!request.isSeller) {
            return next(createError(403, 'Apenas prestadores podem criar novos serviços!'));
        }

        const gig = new Gig({
            userID: request.userID,
            ...request.body
        });
        await gig.save();
        return response.status(201).send(gig);
    }
    catch (err) {
        next(err);
    }
}

const deleteGig = async (request, response, next) => {
    try {
        const gig = await Gig.findOne({ _id: request.params._id });
        if (!gig) return next(createError(404, 'Serviço não encontrado!'));

        if (request.userID !== gig.userID.toString()) {
            return next(createError(403, 'Você só pode deletar seus próprios serviços!'));
        }

        await Gig.deleteOne({ _id: request.params._id });
        return response.status(200).send("Serviço deletado com sucesso!");
    }
    catch (err) {
        next(err);
    }
}

const getGig = async (request, response, next) => {
    try {
        // Busca o serviço e popula os dados do dono (incluindo telefone/phone)
        const gig = await Gig.findOne({ _id: request.params._id }).populate('userID', 'username country image createdAt email description phone');
        if (!gig) return next(createError(404, 'Serviço não encontrado!'));
        
        return response.status(200).send(gig);
    }
    catch (err) {
        next(err);
    }
}

const getGigs = async (request, response, next) => {
    const { category, search, max, min, userID, sort, neighborhood } = request.query;

    try {
        const query = {};

        if (userID) query.userID = userID;
        
        if (category && category !== 'undefined') {
            query.category = { $regex: category, $options: 'i' };
        }

        if (neighborhood) {
            query.neighborhood = { $regex: neighborhood, $options: 'i' };
        }

        if (min || max) {
            query.price = {};
            if (min) query.price.$gte = Number(min);
            if (max) query.price.$lte = Number(max);
        }

        // SUPER BUSCA: Título OU Descrição OU Bairro OU Categoria
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
                { neighborhood: { $regex: search, $options: 'i' } },
                { category: { $regex: search, $options: 'i' } }
            ];
        }

        const gigs = await Gig.find(query)
            .sort({ [sort]: -1 })
            .populate('userID', 'username cover email description isSeller _id image');
            
        return response.status(200).send(gigs);
    }
    catch (err) {
        next(err);
    }
}

// IMPORTANTE: Exportando tudo corretamente
module.exports = {
    createGig,
    deleteGig,
    getGig,
    getGigs
}