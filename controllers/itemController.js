const items = [];

const createItem = (req, res) => {
  items.push(req.body);

  res.status(201).json({
    success: true,
    data: req.body,
  });
};

const getItems = (req, res) => {
  res.json(items);
};

module.exports = {
  createItem,
  getItems,
};