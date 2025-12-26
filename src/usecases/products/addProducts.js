const products = require('../../infrastructure/data/products');

module.exports = function addProduct({ name, quantity, price }) {
  const newProduct = { id: Date.now().toString(), name, quantity, price };
  products.push(newProduct);
  return newProduct;
};
