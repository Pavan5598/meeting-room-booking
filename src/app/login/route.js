import { NextResponse } from "next/server";

export async function POST(req) {
  const body = await req.json();

  const { email, password } = body;

  // dummy check (replace with DB later)
  if (email === "admin@gmail.com" && password === "1234") {
    return NextResponse.json({
      success: true,
      token: "demo-token-123",
    });
  }

  return NextResponse.json({
    success: false,
    message: "Invalid credentials",
  });
}