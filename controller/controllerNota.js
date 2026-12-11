// importação da classe que gerencia as notas na memória
const Nota = require("../model/modelosMongo.js");

// cria e já exporta a função que será responsável pela criação de nota
exports.cria_get = async function (req, res) {
  contexto = {
    titulo_pagina: "Criação de Nota",
  };

  // renderiza o arquivo dentro da pasta view
  res.render("criaNota", contexto);
};

exports.cria_post = async function (req, res) {
  // cria a nota nota
  const nova_nota = {
    titulo: req.body.titulo,
    texto: req.body.texto,
    importancia: req.body.importancia,
    // não precisamos passar o campo 'lida' por ter valor padrão
  };
  await Nota.create(nova_nota);
  // redireciona para a página principal
  res.redirect("/");
};

// cria e já exporta a função que será responsável pela consulta a nota
exports.consulta = async function (req, res) {
  //informação passada como parâmetro na url
  var id = req.params.id;
  var nota = await Nota.findById(id);
  await Nota.updateOne(
    { _id: id }, // filro para encontrar a nota
    { lida: true }, // atualização do campo 'lida' para true
  );
  contexto = {
    titulo_pagina: "Consulta a Nota",
    nota: nota, // remover referência para "dataValues"
  };
  // renderiza o arquivo dentro da pasta view
  res.render("consultaNota", contexto);
};

// cria e já exporta a função que será responsável pela alteração de nota
exports.altera_get = async function (req, res) {
  //informação passada como parâmetro na url
  var id = req.params.id;
  var nota = await Nota.findById(id);
  contexto = {
    titulo_pagina: "Altera a Nota",
    id: nota._id,
    titulo: nota.titulo,
    texto: nota.texto,
    importancia: nota.importancia,
    lida: nota.lida,
  };
  // renderiza o arquivo dentro da pasta view
  res.render("alteraNota", contexto);
};

// cria e já exporta a função que será responsável pela criação de nota
exports.altera_post = async function (req, res) {
  // cria nota com dados do formulário
  const nota_atualizada = {
    titulo: req.body.titulo,
    texto: req.body.texto,
    importancia: req.body.importancia,
    lida: req.body.status === "on" ? true : false,
  };
  // atualiza a nota com os dados do formulário
  await Nota.updateOne({ _id: req.body.id }, nota_atualizada);
  // redireciona para a página principal
  res.redirect("/");
};

// cria e já exporta a função que será responsável pela exclusão da nota
exports.deleta = async function (req, res) {
  //informação passada como parâmetro na url
  var id = req.params.id;
  await Nota.deleteOne({ //Nota.destroy({ where: { id: id },
     _id: id ,
  });
  // redireciona para a página principal
  res.redirect("/");
};

exports.consulta = async function (req, res) {
  //informação passada como parâmetro na url
  var id = req.params.id;
  var nota = await Nota.findById(id);
  await Nota.updateOne(
    { _id: id }, // filro para encontrar a nota
    { lida: true }, // atualização do campo 'lida' para true
  );
  contexto = {
    titulo_pagina: "Consulta a Nota",
    nota: nota, // remover referência para "dataValues"
  };
  // renderiza o arquivo dentro da pasta view
  res.render("consultaNota", contexto);
};

exports.altera_status = async function (req, res) {
  var id = req.params.id;
  var nota = await Nota.findById(id); //Trocar função "findByPk()" (Sequelize) para "findById()" (Mongoose)

  await Nota.updateOne({ _id: id }, { lida: !nota.lida }); //Trocar função "update() para "updateOne()"
  // redireciona para a página principal
  res.redirect("/");
};
