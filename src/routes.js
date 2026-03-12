import { Database } from "./database.js";
import { randomUUID } from "node:crypto";
import { buildRoutePath } from "./utils/build-route-path.js";
import { extractQueryParam } from "./utils/extract-query-param.js";
import { describe } from "node:test";
const database = new Database();

export const routes = [
  {
    method: "GET",
    path: buildRoutePath("/tasks"),
    handler: (req, res) => {
      const { search } = req.query;
      return res.end(
        JSON.stringify(
          database.select(
            search ? { title: search, description: search } : null,
          ),
        ),
      );
    },
  },
  {
    method: "POST",
    path: buildRoutePath("/tasks"),
    handler: (req, res) => {
      const { title, description } = req.body;
      const task = {
        id: randomUUID(),
        title,
        description,
        completed_at: null,
        created_at: new Date(),
        updated_at: new Date(),
      };

      database.insert(task);

      return res
        .writeHead(201)
        .end(JSON.stringify({ message: "Tarefa criada com sucesso!" }));
    },
  },
  {
    method: "DELETE",
    path: buildRoutePath("/tasks/:id"),
    handler: (req, res) => {
      const { id } = req.params;
      const { task, index } = database.findOneWithIndex(id);

      if (!task) {
        return res.writeHead(404).end("Tarefa não encontrada");
      }

      database.delete(index);

      return res.writeHead(204).end();
    },
  },
  {
    method: "PUT",
    path: buildRoutePath("/tasks/:id"),
    handler: (req, res) => {
      const { id } = req.params;
      const { title, description } = req.body;

      const { task, index } = database.findOneWithIndex(id);

      if (!task) {
        return res.writeHead(404).end("Tarefa não encontrada");
      }

      const payload = {
        title: title || task.title,
        description: description || task.description,
        completed_at: task.completed_at,
        created_at: task.created_at,
        updated_at: new Date(),
      };
      database.update(index, payload);

      return res.writeHead(204).end();
    },
  },
  {
    method: "PATCH",
    path: buildRoutePath("/tasks/:id/completed"),
    handler: (req, res) => {
      const { id } = req.params;

      const { task, index } = database.findOneWithIndex(id);

      if (!task) {
        return res.writeHead(404).end("Tarefa não encontrada");
      }

      database.path(index, task.completed_at ? null : new Date());

      return res.writeHead(204).end();
    },
  },
];
