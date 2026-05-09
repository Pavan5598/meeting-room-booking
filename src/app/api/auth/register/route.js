import { NextResponse } from "next/server";

import bcrypt from "bcryptjs";

import connectDB from "@/lib/db";

import User from "@/models/User";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const {
      name,
      email,
      password,
      role,
    } = body;

    // Validation

    if (
      !name ||
      !email ||
      !password
    ) {
      return NextResponse.json({
        success: false,
        message: "All fields are required",
      });
    }

    // Existing user

    const existingUser =
      await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json({
        success: false,
        message: "User already exists",
      });
    }

    // Hash password

    const hashedPassword =
      await bcrypt.hash(password, 10);

    // Create user

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    return NextResponse.json({
      success: true,
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: error.message,
    });
  }
}