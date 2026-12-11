// importação da classe que gerencia as notas na memória
const Nota = require("../model/modelos.js");

// cria e já exporta a função que será responsável pela criação de nota
exports.cria_get = async function (req, res) {
  contexto = {
    titulo_pagina: "Criação de Nota",
    versao: 'v1',
  };

  // renderiza o arquivo dentro da pasta view
  res.render("criaNota", contexto);
};

exports.cria_post = async function (req, res) {
  // cria a nota nota
  const nova_nota = {
    titulo: req.body.titulo,
    texto: req.body.texto,
    importancia: Number(req.body.importancia),
    // não precisamos passar o campo 'lida' por ter valor padrão
    versao: 'v1',
  };
  await Nota.create(nova_nota);
  // redireciona para a página principal
  res.redirect("/v1");
};

// cria e já exporta a função que será responsável pela consulta a nota
exports.consulta = async function (req, res) {
  //informação passada como parâmetro na url
  var id = req.params.id;
  var nota = await Nota.findByPk(id);
  await Nota.update({ lida: true }, { where: { id: id } });
  contexto = {
    titulo_pagina: "Consulta a Nota",
    id: nota.id,
    titulo: nota.titulo,
    texto: nota.texto,
    importancia: nota.importancia,
    versao: 'v1',
  };
  // renderiza o arquivo dentro da pasta view
  res.render("consultaNota", contexto);
};
// cria e já exporta a função que será responsável pela alteração de nota
exports.altera_get = async function (req, res) {
  //informação passada como parâmetro na url
  var id = req.params.id;
  var nota = await Nota.findByPk(id);
  contexto = {
    titulo_pagina: "Altera a Nota",
    id: nota.id,
    titulo: nota.titulo,
    texto: nota.texto,
    importancia: nota.importancia,
    lida: nota.lida,
    versao: 'v1',
  };
  // renderiza o arquivo dentro da pasta view
  res.render("alteraNota", contexto);
};

// cria e já exporta a função que será responsável pela criação de nota
exports.altera_post = async function (req, res) {
  // cria nota com dados do formulário
  const nova_nota = {
    titulo: req.body.titulo,
    texto: req.body.texto,
    importancia: Number(req.body.importancia),
    lida: req.body.status === "on" ? true : false,
  };
  // atualiza a nota com os dados do formulário
  await Nota.update(nova_nota, { where: { id: req.body.id } });
  // redireciona para a página principal
  res.redirect("/v1");
};

// cria e já exporta a função que será responsável pela exclusão da nota
exports.deleta = async function (req, res) {
  //informação passada como parâmetro na url
  var id = req.params.id;
  await Nota.destroy({
    where: {id: id},
  });
  // redireciona para a página principal
  res.redirect("/v1");
};

exports.altera_status = async function (req, res) {
  var id = req.params.id;
  var nota = await Nota.findByPk(id);
  await Nota.update({ lida: !nota.lida }, { where: { id: nota.id } });
  // redireciona para a página principal
  res.redirect("/v1");
};
