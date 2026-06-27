const Joi = require("joi");

const itemSchema = Joi.object({
  name: Joi.string().min(3).required(),

  price: Joi.number().min(1).required(),
});

module.exports = itemSchema;