import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      lowercase: true,
      trim: true,
      unique: [true, "email already taken"],
      required: [true, "email is requried"],
    },
    password: {
      type: String,
      required: [true, "password is required"],
      minlength: [6, "password min 6 digits required"],
      select: false,
    },
  },
  { timestamps: true },
);

// hash password before save
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  // save hash pass
  const hashPass = await bcrypt.hash(this.password, 10);
  this.password = hashPass;
  return next();
});

// method to comare hash pass
userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

export const userModel = mongoose.model("user", userSchema);
