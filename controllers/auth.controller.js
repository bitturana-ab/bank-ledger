const registerController = async (req, res) => {
  res
    .status(201)
    .json({
      success: true,
      message: "User register successfully",
      user: req.body,
    });
};

const loginController = async (req, res) => {
  res.status(200).json({ success: true, message: "User logged in" });
};

export { registerController, loginController };
