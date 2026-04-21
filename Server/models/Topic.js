const mongoose = require("mongoose");

const topicSchema = new mongoose.Schema({
  name: String,
  hrs: Number,
  completed: { type: Boolean, default: false },
  projects: [String]
});

module.exports = mongoose.model("Topic", topicSchema);