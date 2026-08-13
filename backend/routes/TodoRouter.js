const express = require('express');
const router = express.Router();
const TodoController = require('../controllers/TodoController');

router.get('/', TodoController.getAllDataTodo);
router.post('/', TodoController.createTodo);
router.get('/:id', TodoController.getTodoById);
router.delete('/:id', TodoController.deleteTodo);
router.put('/:id', TodoController.updateTodo);
module.exports = router;
