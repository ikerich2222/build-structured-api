const express = require("express");

const router = express.Router();

const validate = require("../middleware/validate");

const itemSchema = require("../validators/itemValidator");

const {
  createItem,
  getItems,
} = require("../controllers/itemController");

router.get("/items", getItems);

router.post(
  "/items",
  validate(itemSchema),
  createItem
);

module.exports = router;