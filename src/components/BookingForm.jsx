"use client";

import { useEffect, useState } from "react";

export default function BookingForm({ setRefresh }) {
  const [rooms, setRooms] = useState([]);

  const [formData, setFormData] = useState({
    employeeName: "",
    room: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  // Fetch Rooms
  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const response = await fetch("/api/rooms");
      const data = await response.json();

      if (data.success) {
        setRooms(data.rooms);
      }
    } catch (error) {
      console.log("Rooms fetch error:", error);
    }
  };

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit booking
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    // 🔒 IMPORTANT: prevent invalid token request
    if (!token) {
      alert("You are not logged in");
      return;
    }

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      alert(data.message);

      if (data.success) {
        setRefresh((prev) => !prev);

        // reset form
        setFormData({
          employeeName: "",
          room: "",
          date: "",
          startTime: "",
          endTime: "",
        });
      }
    } catch (error) {
      console.log("Booking error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="max-w-sm mx-auto bg-white p-4 rounded shadow">

      <h2 className="text-sm font-semibold mb-3">
        Create Booking
      </h2>

      <form onSubmit={handleSubmit} className="space-y-2">

        {/* Employee Name */}
        <input
          type="text"
          name="employeeName"
          placeholder="Employee Name"
          value={formData.employeeName}
          onChange={handleChange}
          className="w-full border p-2 rounded text-xs"
          required
        />

        {/* Room Dropdown */}
        <select
          name="room"
          value={formData.room}
          onChange={handleChange}
          className="w-full border p-2 rounded text-xs"
          required
        >
          <option value="">Select Room</option>

          {rooms.map((room) => (
            <option key={room._id} value={room._id}>
              {room.roomName}
            </option>
          ))}
        </select>

        {/* Date */}
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full border p-2 rounded text-xs"
          required
        />

        {/* Time */}
        <div className="grid grid-cols-2 gap-2">
          <input
            type="time"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            className="border p-2 rounded text-xs"
            required
          />

          <input
            type="time"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            className="border p-2 rounded text-xs"
            required
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-black text-white w-full py-2 rounded text-xs hover:bg-gray-800"
        >
          Book Room
        </button>

      </form>
    </div>
  );
}