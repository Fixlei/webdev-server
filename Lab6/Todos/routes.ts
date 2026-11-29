import type { Express, Request, Response } from "express";
import TodosDao from "./dao";
import { stat } from "fs";

export default function TodoRoutes(app: Express) {
  const dao = TodosDao();

  app.get("/lab6/todos", async (req: Request, res: Response) => {
    const todos =
      req.query.completed === "true"
        ? await dao.findCompletedTodos()
        : await dao.findAllTodos();
    res.json(todos);
  });

  app.get("/lab6/todos/:todoId", async (req: Request, res: Response) => {
    const todo = await dao.findTodoById(req.params.todoId);
    if (!todo) {
      res.sendStatus(404);
      return;
    }
    res.json(todo);
  });

  app.post("/lab6/todos", async (req: Request, res: Response) => {
    const newTodo = await dao.createTodo(req.body);
    res.json(newTodo);
  });

  app.put("/lab6/todos/:todoId", async (req: Request, res: Response) => {
    const status = await dao.updateTodo(req.params.todoId, req.body);
    res.json(status);
  });

  app.delete("/lab6/todos/:todoId", async (req: Request, res: Response) => {
    const status = await dao.deleteTodo(req.params.todoId);
    res.json(status);
  });
}
