// Routes/signupRoute.js
const express = require('express');
const router = express.Router();
const User = require('../Models/Signup');  

// POST /api/signup
router.post('/', async (req, res, next) => {
  try {
    const { username, password } = req.body;

    // Basic server-side validation
    if (!username || !password) {
      return res
        .status(400)
        .json({ success: false, message: 'All fields are required' });
    }

    

    // Check for existing email
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res
        .status(409)
        .json({ success: false, message: 'Username already registered' });
    }


    const newUser = new User({ username, password });
    await newUser.save();

    res
      .status(201)
      .json({ success: true, message: 'User created successfully' });
  } catch (err) {
    next(err);
  }
});







module.exports = router;