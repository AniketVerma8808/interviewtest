const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  // Name, Email, Mobile No. and Age.
  name: String,
  email: String,
  mobile: String,
  age: String,
});

module.exports = mongoose.model("Student", studentSchema);
