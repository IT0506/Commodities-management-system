const products = require('../../infrastructure/data/products');

module.exports = function deleteProduct(id) {
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return null;
  const removed = products.splice(index, 1);
  return removed[0];
};
