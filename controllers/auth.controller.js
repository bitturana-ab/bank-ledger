import { userModel } from "../models/user.model.js";

/**
 * - api "/api/auth/register"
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
    // auto hash with pre save
    const user = await userModel.create({
      email,
      password,
    });

    res.status(201).json({
      success: true,
      message: "User register successfully",
      user: user,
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
