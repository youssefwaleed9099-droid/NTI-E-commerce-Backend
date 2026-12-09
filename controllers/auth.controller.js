const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

// console.log("SECRET_KEY:", process.env.SECRET_KEY);

const signToken = (user) => {
  return jwt.sign(
    { id: user._id, name: user.username, role: user.role },
    process.env.SECRET_KEY,
    { expiresIn: process.env.JWT_EXPIRES_IN },
  );
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const myUser = await User.findOne({ email, isDeleted: false });
  if (!myUser) {
    return res.status(401).json({ error: "Email or password is not correct" });
  }

  const isCorrect = await myUser.isCorrectPassword(password);
  if (!isCorrect) {
    return res.status(401).json({ error: "Email or password is not correct" });
  }
  const token = signToken(myUser);
  res.status(200).json({ message: "Access Token", data: token });
};
