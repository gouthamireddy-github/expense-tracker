const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
    {
        title:{type: String, required: true, trim: true},
        amount:{type: Number, required: true, min: 0},
        category:{type: String,
            enum: ["food", "transportation", "entertainment", "utilities", "healthcare", "education", "personal care", "miscellaneous"],
            default: "miscellaneous",
        },
        date: {type : Date, default: Date.now},
    },
    {timestamps: true},
    
);

module.exports = mongoose.model("Expense", expenseSchema);