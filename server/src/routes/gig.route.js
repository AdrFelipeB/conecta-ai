const express = require('express');
// Importando o Guarda diretamente
const authenticate = require('../middlewares/authenticate');
// Importando o Controlador
const { createGig, deleteGig, getGig, getGigs } = require('../controllers/gig.controller');

const router = express.Router();

// Debug para garantir que as funções existem (aparecerá no terminal se algo falhar)
if (!authenticate) console.error("ERRO CRÍTICO: 'authenticate' não foi importado corretamente!");
if (!createGig) console.error("ERRO CRÍTICO: 'createGig' não foi importado corretamente!");

// Rotas
router.post('/', authenticate, createGig); // Criar
router.delete('/:_id', authenticate, deleteGig); // Deletar
router.get('/:_id', getGig); // Pegar um (Note que é /:_id, singular)
router.get('/', getGigs); // Pegar todos (Busca)

module.exports = router;