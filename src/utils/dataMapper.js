const mapOrderToDatabase = (payload) => {
    return {
        orderId: payload.numeroPedido,
        value: payload.valorTotal,
        creationDate: payload.dataCriacao,
        items: payload.items.map(item => ({
            productId: item.idItem,
            quantity: item.quantidadeItem,
            price: item.valorItem
        }))
    };
};

module.exports = { mapOrderToDatabase };