const loginUser = require('../../usecases/auth/loginUser');

exports.login = (req, res) => {
  try {
    const token = loginUser(req.body.email, req.body.password);
    res.json({ token });
  } catch (e) {
    res.status(401).json({ message: e.message });
  }
};