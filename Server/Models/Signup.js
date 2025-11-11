// Models/User.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const signupSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true
    },


    password: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);


module.exports = mongoose.model('Signup', signupSchema);