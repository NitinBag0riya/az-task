import { Router } from 'express';
import { todoController } from '../controllers/todoController.js';

export const todoRoutes = Router();

todoRoutes
  .route('/')
  .get(todoController.getAll)
  .post(todoController.create);

todoRoutes
  .route('/:id')
  .get(todoController.getById)
  .put(todoController.update)
  .delete(todoController.delete);
