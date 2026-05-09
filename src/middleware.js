import { NextResponse } from "next/server";

import jwt from "jsonwebtoken";

export function middleware(req) {
  try {
    const authHeader =
      req.headers.get("authorization");

    // No token

    if (!authHeader) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    // Extract token

    const token =
      authHeader.replace("Bearer ", "");

    // Verify token

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Admin-only routes

    if (
      req.nextUrl.pathname.startsWith(
        "/api/rooms"
      )
    ) {
      if (decoded.role !== "admin") {
        return NextResponse.json(
          {
            success: false,
            message:
              "Access denied. Admin only.",
          },
          {
            status: 403,
          }
        );
      }
    }

    return NextResponse.next();
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid token",
      },
      {
        status: 401,
      }
    );
  }
}

export const config = {
  matcher: [
    "/api/bookings/:path*"
  ],
};