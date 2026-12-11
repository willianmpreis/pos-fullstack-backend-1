const { Sequelize } = require("sequelize");
const sequelize = new Sequelize(
  "notas", //nome da base de dados
  "fullstack", // nome do usuário do banco de dados
  "pw_fullstack", // senha do usuário
  {
    host: "localhost", // endereço do BD
    dialect: "mysql", // dialeto do BD
    dialectOptions: {
      allowPublicKeyRetrieval: true, // ok em dev local; em produção use TLS
    },
  },
);

sequelize
  .authenticate()
  .then(() => {
    console.log("Conexão com banco de dados estabelecida com sucesso.");
  })
  .catch((error) => {
    console.error("Erro ao se conectar ao banco de dados: ", error);
  });

module.exports = sequelize; //exportar
