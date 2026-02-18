import express from "express";
import cookieParser from "cookie-parser";

// router import
import authRouter from "./routes/auth.route.js";

import dotenv from "dotenv";
import connectDB from "./config/dbConfig.js";
dotenv.config();
connectDB();
const app = express();
const PORT = process.env.PORT || 8000;
// middleware
app.use(express.json());
app.use(cookieParser());

// routes
app.get("/", (req, res) => {
  res.send("running on port");
});
app.use("/api/auth", authRouter);

app.listen(PORT, () => {
  console.log(`app running on ${PORT}`);
});
