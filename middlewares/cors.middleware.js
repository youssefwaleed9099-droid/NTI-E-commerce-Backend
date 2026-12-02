const cors = require("cors");

const allowedOrigins = process.env.ALLOWED_ORIGINS.split(",");

const corsOption = {
  origin: function (origin, cb) {
    if (!origin) return cb(null, true);
    if (!allowedOrigins.includes(origin)) {
      return cb(null, true);
    } else {
      return cb(new Error("Cors policy: origin not allowed"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

module.exports = cors(corsOption);
