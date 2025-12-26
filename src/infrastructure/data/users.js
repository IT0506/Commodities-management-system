const bcrypt = require('bcryptjs');

module.exports = [
  {
    id: '1',
    email: 'manager@test.com',
    password: bcrypt.hashSync('manager123', 8),
    role: 'MANAGER'
  },
  {
    id: '2',
    email: 'store@test.com',
    password: bcrypt.hashSync('store123', 8),
    role: 'STORE_KEEPER'
  }
];
