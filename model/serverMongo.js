const mongoose = require("mongoose");
// string de conexão com o banco de dados MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Conexão com banco de dados estabelecida com sucesso.");
  })
  .catch((error) => {
    console.error("Erro ao se conectar ao banco de dados: ", error);
  });
module.exports = mongoose; //exportar
