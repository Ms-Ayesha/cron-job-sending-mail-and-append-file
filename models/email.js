const mongoose = require("mongoose");

const emailSchema = new mongoose.Schema({
  to: String,
  subject: String,
  body: String,
});
module.exports = mongoose.model("cronjob", emailSchema);

