const { DataTypes, Model } = require("sequelize");
const sequelize = require("./server.js");
class Nota extends Model {} // classe herdando de 'Model'
Nota.init(
  // construtor com a definição dos atributos
  {
    // substituindo o atributo 'chave'
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    titulo: { type: DataTypes.STRING, unique: true, allowNull: false },
    texto: { type: DataTypes.TEXT, allowNull: false },
    importancia: { type: DataTypes.INTEGER, allowNull: false },
    lida: { type: DataTypes.BOOLEAN, defaultValue: false },
  },
  {
    // condigurações adicionais do modelo
    sequelize, // para estabelecer conexão com BD
    freezeTableName: true, // nome da tabela igual ao nome da classe
    createdAt: "criada_em", // nome do atributo 'createdAt'
    updatedAt: "atualizada_em", // nome do atributo 'updatedAt'
  },
);

/*
sequelize.sync({ alter: true }).then(() => { // alter: true, para aplicar alterações de código no BD
console.log('Modelos sincornizados com o banco de dados.');
}).catch((error) => {
console.error('Erro ao sincronizar modelos com o banco de dados: ', error);
});
*/
//Ajuste para o banco só sincronizar quando eu fizer uma chamada manual
//node .\model\modelo.js
if (require.main === module) {
  // só sincroniza com: node .\model\modelo.js
  sequelize
    .sync({ alter: true })
    .then(() => {
      // alter: true, para aplicar alterações de código no BD
      console.log("Modelos sincronizados com o banco de dados.");
    })
    .catch((error) => {
      console.error(
        "Erro ao sincronizar modelos com o banco de dados: ",
        error,
      );
    });
}

class Pessoa extends Model {}
Pessoa.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    nome: { type: DataTypes.STRING, allowNull: false },
    sobrenome: { type: DataTypes.STRING, allowNull: false },
    idade: { type: DataTypes.INTEGER, allowNull: false },
    altura: { type: DataTypes.FLOAT, allowNull: false },
  },
  {
    sequelize,
    freezeTableName: true,
    createdAt: "criada_em",
    updatedAt: "atualizada_em",
  },
);

class Endereco extends Model {}
Endereco.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    rua: { type: DataTypes.STRING, allowNull: false },
    bairro: { type: DataTypes.STRING, allowNull: false },
    numero: { type: DataTypes.INTEGER, allowNull: false },
    cep: { type: DataTypes.STRING }, // opcional
  },
  {
    sequelize,
    freezeTableName: true,
    createdAt: "criada_em",
    updatedAt: "atualizada_em",
  },
);

class Tarefa extends Model {}
Tarefa.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    nome: { type: DataTypes.STRING, allowNull: false },
    categoria: { type: DataTypes.STRING, allowNull: false },
    prazo: { type: DataTypes.INTEGER, allowNull: false }, //prazo em dias
  },
  {
    sequelize,
    freezeTableName: true,
    createdAt: "criada_em",
    updatedAt: "atualizada_em",
  },
);
// Definindo o relacionamento 1:N entre Pessoa e Tarefa
Pessoa.hasMany(Tarefa, {
  onDelete: "CASCADE",
  onUpdate: "RESTRICT",
  foreignKey: {
    name: "pessoa_id",
    allowNull: false,
  },
});
Tarefa.belongsTo(Pessoa, {
  foreignKey: {
    name: "pessoa_id",
  },
});

// Definindo o relacionamento 1:1 entre Pessoa e Endereco
//Pessoa.hasOne(Endereco);
//Endereco.belongsTo(Pessoa);
Pessoa.hasOne(Endereco, {
  onDelete: "CASCADE",
  onUpdate: "RESTRICT",
  foreignKey: {
    name: "pessoa_id",
    allowNull: false,
  },
});
Endereco.belongsTo(Pessoa, {
  foreignKey: {
    name: "pessoa_id",
  },
});

class Grupo extends Model {}
Grupo.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    nome: { type: DataTypes.STRING, allowNull: false },
    descricao: { type: DataTypes.STRING, allowNull: false },
    limite_participantes: { type: DataTypes.INTEGER, allowNull: false },
  },
  {
    sequelize,
    freezeTableName: true,
    createdAt: "criada_em",
    updatedAt: "atualizada_em",
  },
);
// Definindo o relacionamento N:M entre Pessoa e Grupo
Pessoa.belongsToMany(Grupo, {
  through: "Pessoa_Grupo",
  foreignKey: "pessoa_id",
  otherKey: "grupo_id",
});
Grupo.belongsToMany(Pessoa, {
  through: "Pessoa_Grupo",
  foreignKey: "grupo_id",
  otherKey: "pessoa_id",
});

module.exports = Nota;
