import express from "express";
import mongoose from "mongoose";
import index from "./routes/index.js";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use("/api", index);
mongoose
  .connect("mongodb://localhost:27017/expenseTracker")
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
  });


const PORT = 3000;

app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});