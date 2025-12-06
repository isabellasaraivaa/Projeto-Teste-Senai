const { error } = require("console");
const sql = require("mssql");

const config = {
    user: "SEU_USUARIO",
    password: "SUA_SENHA",
    database: "Estelix", 
    server: "SEU_SERVIDOR",  // Ex: localhost
    options: {
        trustServerCertificate: true,
        encrypt: false
    }
};

const pool = new sql.ConnectionPool(config)
    .connect()
    .then(pool => {
        console.log("Conectado ao SQL Server");
        return pool;
    })
    .catch(err => console.log("Erro ao conectar SQL Server:", error));

module.exports = {
    sql,
    pool
};
