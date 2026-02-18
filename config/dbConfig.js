import e from "express";
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose
      .connect(process.env.MONGO_URI)
      .then(() => {
        console.log("db connected");
      })
      .catch((err) => {
        console.log("error  connecting db", err);
      });
  } catch (err) {
    console.log("connection error", err);
  }
};

export default connectDB;
