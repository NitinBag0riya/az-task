import { cosmosDb } from '../database/cosmos.js';
import { v4 as uuidv4 } from 'uuid';

const { container, healthCheck } = cosmosDb;
const PARTITION_KEY = 'todos';

export const todoController = {

  async healthCheck(req, res, next) {
    try {
      const { status } = await healthCheck();
      res.json({ status });
    } catch (error) {
      next(error);
    }
  },

  async getAll(req, res, next) {
    try {
      const querySpec = {
        query: 'SELECT * FROM c WHERE c.partitionKey = @partitionKey ORDER BY c.createdAt DESC',
        parameters: [{ name: '@partitionKey', value: PARTITION_KEY }],
      };

      const { resources: todos } = await container.items.query(querySpec).fetchAll();
      res.json({ data: todos, count: todos.length });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const { title, description, completed } = req.body;
      const newTodo = { id: uuidv4(), partitionKey: PARTITION_KEY, title, description, completed, createdAt: new Date().toISOString() };
      const { resource: todo } = await container.items.create(newTodo);
      res.status(201).json(todo);
    } catch (error) {
      next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const { resource: todo } = await container.item(id, PARTITION_KEY).read();
      if (!todo) return res.status(404).json({ message: 'Todo not found' });
      res.json(todo);
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const { title, description, completed } = req.body;
      const { resource: existingTodo } = await container.item(id, PARTITION_KEY).read();
      if (!existingTodo) return res.status(404).json({ message: 'Todo not found' });

      const updatedTodo = {
        ...existingTodo,
        title: title !== undefined ? title : existingTodo.title,
        description: description !== undefined ? description : existingTodo.description,
        completed: completed !== undefined ? completed : existingTodo.completed
      };

      const { resource: todo } = await container.item(id, PARTITION_KEY).replace(updatedTodo);
      res.json(todo);
    } catch (error) {
      next(error);
    }
  },

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      await container.item(id, PARTITION_KEY).delete();
      res.status(204).end();
    } catch (error) {
      next(error);
    }
  },
}