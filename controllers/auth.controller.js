import { userModel } from "../models/user.model.js";
import jwt from "jsonwebtoken";

/**
 * - POST "/api/auth/register"
 * @body {email,password} req
 * @json {success,message,user} res
 * @returns
 */
const registerController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(403)
        .json({ success: false, message: "email or password required" });
    }
    // check if user with email already exists or not
    const existUser = await userModel.findOne({ email: email });
    if (existUser) {
      return res.status(403).json({
        success: false,
        message: "User already exist",
      });
    }
    // auto hash with pre save
    const user = await userModel.create({
      email,
      password,
    });
    // generate token by jwt
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "3d",
    });
    // set token to cookies
    res.cookie("token", token);

    res.status(201).json({
      success: true,
      message: "User register successfully",
      user: {
        _id: user._id,
        email: user.email,
      },
      token,
    });
  } catch (err) {
    console.log("user register error", err);
    res.status(400).json({ success: false, message: "user register error" });
  }
};

const loginController = async (req, res) => {
  res.status(200).json({ success: true, message: "User logged in" });
};

export { registerController, loginController };
