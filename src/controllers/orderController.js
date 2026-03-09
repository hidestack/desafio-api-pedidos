const Order = require('../models/Order');
const { mapOrderToDatabase } = require('../utils/dataMapper');

// Criar novo pedido
exports.createOrder = async (req, res) => {
    try {
        // Mapeia os dados recebidos
        const mappedData = mapOrderToDatabase(req.body);

        // Tenta criar no banco
        const newOrder = new Order(mappedData);
        await newOrder.save();

        // Retorna sucesso (201 Created)
        return res.status(201).json({
            message: "Pedido criado com sucesso!",
            order: newOrder
        });

    } catch (error) {
        // Tratamento de erro (ex: pedido duplicado)
        if (error.code === 11000) {
            return res.status(409).json({ error: "Pedido com este número já existe." });
        }
        return res.status(500).json({ error: "Erro interno no servidor ao criar pedido." });
    }
};

// Obter pedido
exports.getOrder = async (req, res) => {
    try {
        const orderId = req.params.id;
        const order = await Order.findOne({ orderId: orderId });

        if (!order) {
            return res.status(404).json({ error: "Pedido não encontrado." }); // 404 Not Found
        }

        return res.status(200).json(order); // 200 OK

    } catch (error) {
        return res.status(500).json({ error: "Erro interno ao buscar pedido." });
    }
};
// Listar todos os pedidos
exports.listOrders = async (req, res) => {
    try {
        const orders = await Order.find();
        return res.status(200).json(orders);
    } catch (error) {
        return res.status(500).json({ error: "Erro ao listar pedidos." });
    }
};

//  Atualizar pedido
exports.updateOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const mappedData = mapOrderToDatabase(req.body); // Mapeia novamente caso o body venha no formato original

        const updatedOrder = await Order.findOneAndUpdate(
            { orderId: id },
            mappedData,
            { new: true } // Retorna o documento já atualizado
        );

        if (!updatedOrder) return res.status(404).json({ error: "Pedido não encontrado." });

        return res.status(200).json(updatedOrder);
    } catch (error) {
        return res.status(500).json({ error: "Erro ao atualizar pedido." });
    }
};

// Deletar pedido
exports.deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Order.findOneAndDelete({ orderId: id });

        if (!deleted) return res.status(404).json({ error: "Pedido não encontrado." });

        return res.status(204).send(); // 204 No Content é o padrão para delete bem-sucedido
    } catch (error) {
        return res.status(500).json({ error: "Erro ao deletar pedido." });
    }
};