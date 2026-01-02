const mongoose = require("mongoose");
const chatSchema = new mongoose.Schema({
  email: String,
  question: String,
  answer: String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model("Chat", chatSchema);
