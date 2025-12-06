const express = require("express");
const app = express();
const clientesRoutes = require("./router/clienteRoutes");

app.use(express.json()); //permite JSON no body

//rotas de clientes
app.use("/clientes", clientesRoutes);

//porta do servidor
const PORT = 8081;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);

});