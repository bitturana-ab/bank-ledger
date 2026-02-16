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

/**
 * - POST '/api/auth/login'
 * @body {email,password} req
 * @json {token} res
 */
const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(401)
        .json({ success: false, message: "Email or password required" });
    }
    const user = await userModel.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Email or password is INVALID",
      });
    }

    // if user then compare pass
    const isValidPassword = await user.comparePassword(password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: "Email or password is INVALID",
      });
    }
    // if valid pass then generate token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "3d",
    });
    res.cookie("token", token);
    res.status(401).json({
      success: true,
      message: "Login successfully",
      user: {
        email: user.email,
      },
      token,
    });
  } catch (error) {
    res.status(403).json({ success: false, message: "User logged error" });
  }
};

export { registerController, loginController };
