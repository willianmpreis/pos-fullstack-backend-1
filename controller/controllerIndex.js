// importação da classe que gerencia as notas
const Nota = require("../model/modelosMongo.js");
// cria e já exporta a função que será responsável pela tela principal
exports.get_tela_principal = async function (req, res) {
  // lista todas as notas utilizando o método do Mongoose
  const notas = await Nota.find({});
  const contexto = {
    titulo_pagina: "Gerenciador de Notas de Texto",
    notas: notas,
  };
  // renderiza o arquivo index.hbs, dentro da pasta view
  res.render("index", contexto);
};

exports.sobre = async function (req, res) {
  contexto = {
    titulo_pagina: "Sobre o Aplicativo",
  };

  // renderiza o arquivo na dentro da pasta view
  res.render("sobre", contexto);
};