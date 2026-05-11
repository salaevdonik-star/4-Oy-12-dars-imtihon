const uuid = require("uuid");
const { read_file, write_file } = require("../fs/file-manager");

// get_all_todo
const getAllTodo = async (req, res) => {
  try {
    const todo = read_file("todo.json");

    res.status(200).json(todo);
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// get_one_todo
const getOneTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = read_file("todo.json");

    const foundedTodo = todo.find((item) => item.id === id);

    if (!foundedTodo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    res.status(200).json(foundedTodo);
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// Add todo
const AddTodo = async (req, res) => {
  try {
    const { title } = req.body;

    const todo = read_file("todo.json");

    todo.push({
      id: uuid.v4(),
      title,
      completed: false,
    });

    write_file("todo.json", todo);

    res.status(201).json({
      message: "Added new todo",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// update_todo
const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = read_file("todo.json");

    const foundedTodo = todo.find((item) => item.id === id);

    if (!foundedTodo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    const { title, completed } = req.body;
    todo.forEach((item) => {
      if (item.id === id) {
        item.title = title ? title : item.title;
        item.completed = completed !== undefined ? completed : item.completed;
      }
    });

    write_file("todo.json", todo);

    res.status(200).json({
      message: "Updated todo",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// delete_todo
const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = read_file("todo.json");

    const foundedTodo = todo.find((item) => item.id === id);

    if (!foundedTodo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    const filtered = todo.filter((item) => item.id !== id);
    write_file("todo.json", filtered);

    res.status(200).json({
      message: "Deleted todo",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// complete_todo
const completeTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = read_file("todo.json");

    const foundedTodo = todo.find((item) => item.id === id);

    if (!foundedTodo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    todo.forEach((item) => {
      if (item.id === id) {
        item.completed = !item.completed;
      }
    });

    write_file("todo.json", todo);

    res.status(200).json({
      completed: foundedTodo.completed,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// todo_stats
const todoStats = async (req, res) => {
  try {
    const todo = read_file("todo.json");

    const total = todo.length;
    const completed = todo.filter((item) => item.completed === true).length;
    
    const uncompleted = total - completed; 

    res.status(200).json({
      total,
      completed,
      uncompleted,
      text: `${completed} of ${total} tasks done`,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  getAllTodo,
  getOneTodo,
  AddTodo,
  updateTodo,
  deleteTodo,
  completeTodo,
  todoStats
};
