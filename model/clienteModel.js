// Factory function para criar um novo cliente 
const criarCliente = ({ nome, telefone, email }) => {
    // valida os dados antes de criar o cliente
    validarCliente({ nome, telefone, email });

    // retorna o cliente como objeto
    return { nome, telefone, email };
};

// validação do cliente
const validarCliente = ({ nome, telefone, email }) => {
    // valida nome
    if (!nome || nome.length < 2) {
        throw new Error("Nome inválido. Deve ter pelo menos 2 caracteres.");
    }

    // valida telefone (apenas dígitos, entre 8 e 15 números)
    const telefoneRegex = /^\d{8,15}$/;
    if (!telefone || !telefoneRegex.test(telefone)) {
        throw new Error("Telefone inválido. Deve conter apenas dígitos e ter entre 8 e 15 números.");
    }

    // valida email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        throw new Error("Email inválido! Deve seguir o formato padrão.");
    }
};

// exporta as funções para serem usadas no controller
module.exports = {
    criarCliente,
};
