const { sql, config } = require("../config/db");
const { criarCliente } = require("../model/clienteModel");


// Criar cliente
const cadastrarCliente = async (req, res) => {
    try {
        const { nome, telefone, email } = req.body;

        const novoCliente = criarCliente({ nome, telefone, email });

        let pool = await sql.connect(config);

        const resultado = await pool.request()
            .input("Nome", sql.VarChar, novoCliente.nome)
            .input("Telefone", sql.VarChar, novoCliente.telefone)
            .input("Email", sql.VarChar, novoCliente.email)
            .query(`
                INSERT INTO Clientes (Nome, Telefone, Email)
                OUTPUT INSERTED.IDCliente
                VALUES (@Nome, @Telefone, @Email)
            `);

        const idInserido = resultado.recordset[0].IDCliente;

        res.status(201).json({
            mensagem: "Cliente cadastrado!",
            cliente: { 
                IDCliente: idInserido,
                ...novoCliente
            }
        });

    } catch (error) {
        res.status(400).json({ erro: error.message });
    }
};


// Buscar cliente por email
const buscarClientePorEmail = async (req, res) => {
    try {
        let pool = await sql.connect(config);

        const result = await pool.request()
            .input("Email", sql.VarChar, req.params.email)
            .query("SELECT IDCliente, Nome, Telefone, Email FROM Clientes WHERE Email = @Email");

        if (result.recordset.length === 0) {
            return res.status(404).json({ erro: "Cliente não encontrado." });
        }

        res.json(result.recordset[0]);

    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};


// Atualizar cliente usando o ID
const atualizarCliente = async (req, res) => {
    try {
        const id = req.params.id;
        const { nome, telefone, email } = req.body;

        let pool = await sql.connect(config);

        // Verifica se existe
        const busca = await pool.request()
            .input("ID", sql.Int, id)
            .query("SELECT * FROM Clientes WHERE IDCliente = @ID");

        if (busca.recordset.length === 0) {
            return res.status(404).json({ erro: "Cliente não encontrado." });
        }

        await pool.request()
            .input("ID", sql.Int, id)
            .input("Nome", sql.VarChar, nome)
            .input("Telefone", sql.VarChar, telefone)
            .input("Email", sql.VarChar, email)
            .query(`
                UPDATE Clientes
                SET Nome = @Nome, Telefone = @Telefone, Email = @Email
                WHERE IDCliente = @ID
            `);

        res.json({
            mensagem: "Cliente atualizado!",
            cliente: { idCliente: id, nome, telefone, email }
        });

    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};


// Deletar cliente pelo ID
const deletarCliente = async (req, res) => {
    try {
        const id = req.params.id;

        let pool = await sql.connect(config);

        const result = await pool.request()
            .input("ID", sql.Int, id)
            .query("DELETE FROM Clientes WHERE IDCliente = @ID");

        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ erro: "Cliente não encontrado." });
        }

        res.json({ mensagem: "Cliente deletado!" });

    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};


module.exports = {
    cadastrarCliente,
    buscarClientePorEmail,
    atualizarCliente,
    deletarCliente
};
