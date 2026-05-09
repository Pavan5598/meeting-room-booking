import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Booking from "@/models/Booking";

// CREATE BOOKING
export async function POST(req) {
  try {
    await connectDB();

    // 🔐 Read Authorization header safely
    const authHeader = req.headers.get("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { success: false, message: "No token provided" },
        { status: 401 }
      );
    }

    const token = authHeader.split(" ")[1];

    // 🔐 Demo token validation
    // (replace with JWT later if needed)
    if (token !== "demo-token") {
      return NextResponse.json(
        { success: false, message: "Invalid token" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { employeeName, room, date, startTime, endTime } = body;

    // Validation
    if (!employeeName || !room || !date || !startTime || !endTime) {
      return NextResponse.json({
        success: false,
        message: "All fields are required",
      });
    }

    if (startTime >= endTime) {
      return NextResponse.json({
        success: false,
        message: "Start time must be earlier than end time",
      });
    }

    // Overlap check
    const existingBooking = await Booking.findOne({
      room,
      date,
      startTime: { $lt: endTime },
      endTime: { $gt: startTime },
    });

    if (existingBooking) {
      return NextResponse.json({
        success: false,
        message: "Selected room is already booked for this time.",
      });
    }

    const booking = await Booking.create({
      employeeName,
      room,
      date,
      startTime,
      endTime,
    });

    return NextResponse.json({
      success: true,
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: error.message,
    });
  }
}