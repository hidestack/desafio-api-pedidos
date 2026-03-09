const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    productId: { type: Number, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true }
}, { _id: false }); // Opcional: remove o _id automático dos subdocumentos para ficar igual ao print

const orderSchema = new mongoose.Schema({
    orderId: { type: String, required: true, unique: true },
    value: { type: Number, required: true },
    creationDate: { type: Date, required: true },
    items: [itemSchema]
}, { versionKey: false }); // Remove o "__v" do MongoDB para ficar mais limpo

module.exports = mongoose.model('Order', orderSchema);