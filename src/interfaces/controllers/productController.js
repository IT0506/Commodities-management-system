const getProducts = require('../../usecases/products/getProducts.js');
const addProduct = require('../../usecases/products/addProducts.js');
const updateProduct = require('../../usecases/products/updateProduct.js');

exports.getAll = (req, res) => {
  try {
    const products = getProducts();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch products' });
  }
};

exports.add = (req, res) => {
  try {
    const product = addProduct(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Failed to add product' });
  }
};

exports.update = (req, res) => {
  try {
    const updated = updateProduct(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update product' });
  }
};
exports.delete = (req, res) => {
  const deleted = deleteProduct(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted' });
};