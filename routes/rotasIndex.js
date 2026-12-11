var express = require('express');
var router = express.Router();
var controllerIndex = require('../controller/controllerIndex.js')
var controllerMysql = require('../controller/controllerIndexMySql.js')

/* GET home page. */
router.get('/', controllerIndex.get_tela_principal);
router.get('/v1', controllerMysql.tela_principal);

/* GET página sobre */
router.get('/sobre', controllerIndex.sobre);

module.exports = router;
