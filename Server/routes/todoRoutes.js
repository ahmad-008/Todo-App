import express from 'express';
import { getTodos, deleteTodo, createTodo, toggleTodo } from '../controllers/todoController.js';

const router = express.Router();

router.get('/', getTodos);
router.post('/', createTodo);
router.delete('/:id', deleteTodo);
router.patch('/:id', toggleTodo);

export default router;