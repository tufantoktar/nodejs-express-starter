import Joi from "joi";

export const createTodoSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
  done: Joi.boolean().default(false)
});

export const updateTodoSchema = Joi.object({
  title: Joi.string().min(1).max(200),
  done: Joi.boolean()
}).min(1);
