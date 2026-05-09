"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import BookingForm from "@/components/BookingForm";

import BookingTable from "@/components/BookingTable";

export default function DashboardPage() {
  const router = useRouter();

  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("token");

    localStorage.removeItem("user");

    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-5 px-3">
      <div className="max-w-3xl mx-auto">

        {/* Header */}

        <div className="flex items-center justify-between mb-5">

          <h1 className="text-2xl font-bold">
            Meeting Room Booking
          </h1>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded text-sm"
          >
            Logout
          </button>

        </div>

        {/* Booking Form */}

        <div className="bg-white shadow rounded-md p-4">
          <BookingForm setRefresh={setRefresh} />
        </div>

        {/* Booking Table */}

        <div className="bg-white shadow rounded-md p-4 mt-5">
          <BookingTable refresh={refresh} />
        </div>

      </div>
    </div>
  );
}