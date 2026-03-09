const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.post('/', orderController.createOrder);          // POST - criar novo pedido
router.get('/list', orderController.listOrders);        // GET - listar todos os pedidos
router.get('/:id', orderController.getOrder);           // GET - obter um pedido específico
router.put('/:id', orderController.updateOrder);        // PUT - atualizar um pedido
router.delete('/:id', orderController.deleteOrder);     // DELETE - deletar um pedido

module.exports = router;