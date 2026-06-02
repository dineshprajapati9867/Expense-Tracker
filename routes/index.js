import express from "express";
import userRoutes from "./user.route.js";
import expenseRoutes from "./expense.route.js";

const router = express.Router();

router.use("/", userRoutes);
router.use("/", expenseRoutes);

export default router;