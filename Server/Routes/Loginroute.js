// Routes/Loginroute.js
const express = require('express');
const router  = express.Router();
const User    = require('../Models/Login');

// POST /login/logincheck
router.post('/logincheck', async (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ success: false, message: 'Username and password are required' });
  }

  
  try {
    const user = await User.findOne({ username, password });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: 'Invalid username or password' });
    }

    return res.json({ success: true, message: 'Login successful' });
  } catch (err) {
    next(err);
  }
});


module.exports = router;