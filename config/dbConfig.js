import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose
      .connect(process.env.MONGO_URI)
      .then(() => {
        console.log("db connected", conn);
      })
      .catch(() => {
        console.log("error  connecting db");
      });
  } catch (err) {
    console.log("connection error", err);
  }
};

export default connectDB;
