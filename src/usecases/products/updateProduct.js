const products = require('../../infrastructure/data/products');

module.exports = function updateProduct(id, updateData) {
  const product = products.find(p => p.id === id);
  if (!product) return null;
  Object.assign(product, updateData);
  return product;
};
