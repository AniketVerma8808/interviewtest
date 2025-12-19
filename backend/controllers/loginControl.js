const router = require("express").Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "invalid" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({token})

});

module.exports=router;