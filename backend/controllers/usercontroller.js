import { User } from "../models/usermodel.js";
import bcrypt from "bcrypt";
import nodemailer from "nodemailer";

// Generate 4-digit OTP
const GenerateOtp = () => Math.floor(1000 + Math.random() * 9000).toString();

// ✅ Register user
export const RegUser = async (req, res) => {
  try {
    const { username, lastname, day, month, year, gender, email, password } = req.body;

    if (!username || !lastname || !day || !month || !year || !gender || !email || !password) {
      return res.status(400).json({ message: "Please enter all fields" });
    }

    const checkUser = await User.findOne({ email });
    if (checkUser) {
      return res.status(401).json({ message: "Email already registered" });
    }

    const hashedPass = await bcrypt.hash(password, 10);
    const otp = GenerateOtp();

    const newUser = await User.create({
      username,
      lastname,
      day,
      month,
      year,
      gender,
      email,
      password: hashedPass,
      otp, // save OTP
    });

    // transporter
    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "az3269868@gmail.com",
        pass: "dhrrugvpltwzsicr", // ⚠️ app password
      },
    });

    // email options
    const option = {
      from: "Ali Zahoor <az3269868@gmail.com>",
      to: email,
      subject: "OTP Verification",
      html: `
        <h2>🔐 OTP Verification</h2>
        <p>Hello <b>${username}</b>,</p>
        <p>Your OTP is:</p>
        <h1>${otp}</h1>
        <p>⚠️ This OTP is valid only for <b>5 minutes</b>. Do not share it with anyone.</p>
      `,
    };

    transport.sendMail(option, (error, info) => {
      if (error) console.error("Email error:", error);
      else console.log("Email sent:", info.response);
    });

    res.status(201).json({ message: "User registered successfully", newUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Verify OTP
export const verifyOTP = async (req, res) => {
  try {


    const { otp } = req.body ;
    const { user_id } = req.params;

    if (!otp) return res.status(400).json({ message: "Please enter OTP" });

    const user = await User.findById(user_id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.otp === otp) {
      user.otp = null;
      await user.save();
      return res.json({ message: "OTP verified successfully", user });
    } else {
      return res.status(400).json({ message: "Invalid OTP" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

