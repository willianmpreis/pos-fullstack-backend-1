var express = require('express');
var router = express.Router();
var controllerNota = require('../controller/controllerNotaMysql.js')

/* GET Cria Nota. */
router.get('/cria', controllerNota.cria_get);

/* POST Cria Nota. */
router.post('/cria', controllerNota.cria_post);

/* GET Consulta Nota. */
router.get('/consulta/:id', controllerNota.consulta);

/* GET Altera Nota. */
router.get('/altera/:id', controllerNota.altera_get);

/* POST Altera Nota. */
router.post('/altera/:id', controllerNota.altera_post);

router.get('/lida/:id', controllerNota.altera_status);
router.get('/naolida/:id', controllerNota.altera_status);

/* GET Exclui Nota. */
router.get('/deleta/:id', controllerNota.deleta);

module.exports = router;
