// src/components/BookingTable.jsx

"use client";

import { useEffect, useState } from "react";

export default function BookingTable({ refresh }) {
  const [bookings, setBookings] = useState([]);

  // Fetch Bookings

  const fetchBookings = async () => {
    try {
      const response = await fetch("/api/bookings", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await response.json();

      if (data.success) {
        setBookings(data.bookings);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [refresh]);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">
        Booking List
      </h2>

      {bookings.length === 0 ? (
        <p className="text-xs">
          No bookings found
        </p>
      ) : (
        <div className="overflow-x-auto">

          <table className="w-full border border-gray-300 text-xs">

            <thead>
              <tr className="bg-gray-100">
                <th className="border p-1.5">
                  Employee
                </th>

                <th className="border p-1.5">
                  Room
                </th>

                <th className="border p-1.5">
                  Date
                </th>

                <th className="border p-1.5">
                  Start
                </th>

                <th className="border p-1.5">
                  End
                </th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr
                  key={booking._id}
                  className="text-center"
                >
                  <td className="border p-1.5">
                    {booking.employeeName}
                  </td>

                  <td className="border p-1.5">
                    {booking.room?.roomName}
                  </td>

                  <td className="border p-1.5">
                    {booking.date}
                  </td>

                  <td className="border p-1.5">
                    {booking.startTime}
                  </td>

                  <td className="border p-1.5">
                    {booking.endTime}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>
      )}
    </div>
  );
}