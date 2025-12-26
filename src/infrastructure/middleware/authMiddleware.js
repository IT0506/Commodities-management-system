const jwt = require('jsonwebtoken');
const { secret } = require('../../config/jwt');

module.exports = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'No token provided' });

  try {
    const token = auth.split(' ')[1];
    req.user = jwt.verify(token, secret);
    next();
  } catch {
    res.status(403).json({ message: 'Invalid token' });
  }
};
