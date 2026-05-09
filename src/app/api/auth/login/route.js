import { NextResponse } from "next/server";

import bcrypt from "bcryptjs";

import connectDB from "@/lib/db";

import User from "@/models/User";

import { generateToken } from "@/lib/jwt";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const {
      email,
      password,
    } = body;

    // Validation

    if (!email || !password) {
      return NextResponse.json({
        success: false,
        message:
          "Email and password are required",
      });
    }

    // Check user

    const user = await User.findOne({
      email,
    });

    if (!user) {
      return NextResponse.json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Compare password

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return NextResponse.json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Generate token

    const token = generateToken(user);

    return NextResponse.json({
  success: true,
  message: "Login successful",

  token,

  user: {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  },
});
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: error.message,
    });
  }
}