import bcrypt from "bcryptjs";
import User from "../models/User.js";

export async function register(req, res, next) {
  try {
    const { name, email, password, phone } = req.body ?? {};

    if (
      [name, email, password].some(
        (value) => typeof value !== "string" || !value.trim(),
      )
    ) {
      return res
        .status(400)
        .json({ message: "Name, email and password are required" });
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      return res.status(400).json({ message: "Enter a valid email" });
    }
    if (password.length < 8 || Buffer.byteLength(password) > 72) {
      return res
        .status(400)
        .json({ message: "Password must be 8 to 72 characters" });
    }

    const cleanEmail = email.trim().toLowerCase();
    if (await User.findOne({ email: cleanEmail })) {
      return res.status(409).json({ message: "Email is already registered" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email: cleanEmail,
      password: hashed,
      phone,
    });

    return res.status(201).json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ message: "Email is already registered" });
    }
    return next(error);
  }
}
