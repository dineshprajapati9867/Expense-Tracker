import express from "express";
import {
  createExpense,
  getExpenses,
  updateExpense,
} from "../controller/expense.controller.js";

const router = express.Router();

router.post("/create-expense", createExpense);
router.get("/expenses", getExpenses);
router.put("/update-expense/:id", updateExpense);

export default router;