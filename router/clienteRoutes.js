const express = require("express");
const router = express.Router();

const {
    cadastrarCliente,
    buscarClientePorEmail,
    atualizarCliente,
    deletarCliente
} = require("../controller/clienteController");

router.post("/", cadastrarCliente);               // cadastrar
router.get("/:email", buscarClientePorEmail);    // buscar por email
router.put("/:id", atualizarCliente);            // atualizar por ID
router.delete("/:id", deletarCliente);           // deletar por ID

module.exports = router;
