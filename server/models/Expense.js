
const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  name: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    default: "Other"
  },
  date: {
    type: Date,
    default: Date.now
  },
  recurring: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("Expense", expenseSchema);
