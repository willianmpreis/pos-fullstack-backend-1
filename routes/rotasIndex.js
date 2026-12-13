var express = require('express');
var router = express.Router();
var controllerIndex = require('../controller/controllerIndex.js')

/* GET tela principal. */
router.get('/', controllerIndex.tela_principal);

/* POST tela principal (pesquisa por nome). */
router.post('/', controllerIndex.tela_principal);

/* GET Povoamento dos Bancos de Dados. */
router.get('/criardados', controllerIndex.cria_dados);

module.exports = router;
