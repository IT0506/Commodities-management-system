const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const users = require('../../infrastructure/data/users');
const { secret } = require('../../config/jwt');

module.exports = (email, password) => {
  const user = users.find(u => u.email === email);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    throw new Error('Invalid credentials');
  }

  return jwt.sign(
    { id: user.id, role: user.role },
    secret,
    { expiresIn: '1h' }
  );
};
