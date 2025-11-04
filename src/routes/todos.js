import { Router } from "express";
import { createTodoSchema, updateTodoSchema } from "../validators/todo.js";

const router = Router();

// In-memory store
const store = new Map();
let nextId = 1;

router.get("/", (_req, res) => {
  const items = Array.from(store.values());
  res.json(items);
});

router.post("/", (req, res, next) => {
  const { error, value } = createTodoSchema.validate(req.body, { abortEarly: false });
  if (error) return next({ status: 400, message: error.message });

  const item = { id: String(nextId++), ...value };
  store.set(item.id, item);
  res.status(201).json(item);
});

router.get("/:id", (req, res, next) => {
  const item = store.get(req.params.id);
  if (!item) return next({ status: 404, message: "Todo not found" });
  res.json(item);
});

router.put("/:id", (req, res, next) => {
  const { error, value } = updateTodoSchema.validate(req.body, { abortEarly: false });
  if (error) return next({ status: 400, message: error.message });

  const item = store.get(req.params.id);
  if (!item) return next({ status: 404, message: "Todo not found" });

  const updated = { ...item, ...value };
  store.set(req.params.id, updated);
  res.json(updated);
});

router.delete("/:id", (req, res, next) => {
  if (!store.has(req.params.id)) return next({ status: 404, message: "Todo not found" });
  store.delete(req.params.id);
  res.status(204).send();
});

export default router;
