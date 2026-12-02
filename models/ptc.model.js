// privacy, terms, copyrights

const mongoose = require("mongoose");

const ptcSchema = new mongoose.Schema({
  slug: {
    type: String,
    required: true,
    unique: true,
  },
  content: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("PTC", ptcSchema);
