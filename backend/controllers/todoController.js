const Todo = require('../models/Todo');

const getTodos = async (req, res) => {
  const todos = await Todo.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(todos);
};

const createTodo = async (req, res) => {
  const { title, description, priority } = req.body;
  if (!title) return res.status(400).json({ message: 'Title is required' });
  const todo = await Todo.create({ user: req.user._id, title, description, priority });
  res.status(201).json(todo);
};

const updateTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  if (todo.user.toString() !== req.user._id.toString())
    return res.status(401).json({ message: 'Not authorized' });

  // ✅ returnDocument: 'after' replaces deprecated { new: true }
  const updated = await Todo.findByIdAndUpdate(
    req.params.id,
    req.body,
    { returnDocument: 'after' }
  );
  res.json(updated);
};

const deleteTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  if (todo.user.toString() !== req.user._id.toString())
    return res.status(401).json({ message: 'Not authorized' });

  await todo.deleteOne();
  res.json({ message: 'Todo removed', id: req.params.id });
};

module.exports = { getTodos, createTodo, updateTodo, deleteTodo };