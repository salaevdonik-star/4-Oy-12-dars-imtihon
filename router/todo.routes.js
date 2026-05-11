const {Router} = require("express")
const { getAllTodo, getOneTodo, AddTodo, updateTodo, deleteTodo, completeTodo, todoStats } = require("../controller/todo")

const todoRouter = Router()

todoRouter.get("/get_all_todo", getAllTodo)
todoRouter.get("/get_one_todo/:id", getOneTodo)
todoRouter.get("/todo_stats", todoStats )
todoRouter.post("/add_todo", AddTodo)
todoRouter.put("/update_todo/:id", updateTodo)
todoRouter.delete("/delete_todo/:id", deleteTodo)
todoRouter.patch("/complete_todo/:id", completeTodo )

module.exports = todoRouter