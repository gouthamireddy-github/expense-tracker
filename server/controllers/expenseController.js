const mongoose = require("mongoose");
const Expense = require("../models/Expense");

exports.createExpense = async (req, res) => {

    try {
        const expense = await Expense.create(req.body);
        res.status(201).json(expense);
    } catch (err) {
        res.status(400).json({ message: err.message});
        
    }

};

exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// get expense by id /api/expenses/:id
exports.getExpenseById = async (req, res) => {
  try{
    const {id} = req.params;
  
  if(!mongoose.isValidObjectId(id)){
    return res.status(400).json({ message: "Invalid expense ID" }); 

  }

  const expense = await Expense.findById(id);
  if(!expense){
    return res.status(404).json({ message: "Expense not found" });
  }
  res.json(expense);
}catch(err){
  res.status(500).json({ message: err.message });
}
}


// update expense /api/expenses/:id
exports.updateExpense = async (req, res) => {
  try{
    const {id} = req.params;

    if(!mongoose.isValidObjectId(id)){
      return res.status(400).json({ message: "Invalid expense ID" });
    }

    const expense = await Expense.findByIdAndUpdate(id, req.body,{
      new: true ,
      runValidators: true,
    });

    if(!expense){
      return res.status(404).json({ message: "Expense not found" });
  }
    res.json(expense);
  }
  catch(err){
    res.status(500).json({ message: err.message });
  }
};

// delete expense /api/expenses/:id
exports.deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    if(!mongoose.isValidObjectId(id)){
      return res.status(400).json({ message: "Invalid expense ID" });
    }

    const expense = await Expense.findByIdAndDelete(id);

    if(!expense){
      return res.status(404).json({ message: "Expense not found" });
    }
    res.json({ message: "Expense deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });   
  }
}