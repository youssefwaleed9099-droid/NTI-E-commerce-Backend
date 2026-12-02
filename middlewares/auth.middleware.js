const jwt = require("jsonwebtoken");
const user = require("../models/user.model");

exports.authenticate = async (req, res, next) => {
  //   console.log("Headers:", req.headers);
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }
  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    // console.log(decoded);
    const myUser = await user.findById(decoded.id);
    if (!myUser) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }
    req.user = myUser;
    next();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
