const mongoose = require("./serverMongo.js");
const NotaSchema = new mongoose.Schema(
  {
    // mongoose cria o _id automaticamente (Hexadecimal com 24 caracteres)
    titulo: { type: String, required: true, maxLength: 128 },
    texto: { type: String, required: true },
    importancia: { type: Number, required: true, min: 1, max: 5 },
    lida: { type: Boolean, default: false },
  },
  {
    collection: "nota", // define o nome da coleção
    timestamps: {
      createdAt: "criada_em", // nome do atributo 'createdAt'
      updatedAt: "atualizada_em", // nome do atributo 'updatedAt'
    },
  },
);
// cria o modelo 'Nota' com o schema definido
const Nota = mongoose.model("Nota", NotaSchema);
module.exports = Nota; //exportar o modelo
