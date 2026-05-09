import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Room from "@/models/Room";

export async function GET() {
  try {
    await connectDB();

    const rooms = await Room.find();

    return NextResponse.json({
      success: true,
      rooms,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json({
      success: false,
      message: error.message,
    });
  }
}