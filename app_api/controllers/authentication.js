const mongoose = require('mongoose');
const User = mongoose.model('users');

const register = async (req, res) => {
  try {
    if (!req.body.name || !req.body.email || !req.body.password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const existingUser = await User.findOne({ email: req.body.email });

    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const user = new User({
      name: req.body.name,
      email: req.body.email
    });

    user.setPassword(req.body.password);

    await user.save();

    return res.status(201).json({
      token: user.generateJwt()
    });
  } catch (err) {
    return res.status(400).json(err);
  }
};

const login = async (req, res) => {
  try {
    if (!req.body.email || !req.body.password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: req.body.email });

    if (!user || !user.validPassword(req.body.password)) {
      return res.status(401).json({ message: 'Invalid login credentials' });
    }

    return res.status(200).json({
      token: user.generateJwt()
    });
  } catch (err) {
    return res.status(400).json(err);
  }
};

const profile = (req, res) => {
  return res.status(200).json({
    message: 'Authenticated admin endpoint reached',
    user: req.auth
  });
};

module.exports = {
  register,
  login,
  profile
};
