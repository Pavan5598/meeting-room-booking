"use client";

import { useState } from "react";
import BookingForm from "@/components/BookingForm";
import BookingTable from "@/components/BookingTable";

export default function DashboardPage() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        Meeting Room Booking System
      </h1>

      <div className="space-y-4">
        <BookingForm setRefresh={setRefresh} />
        <BookingTable refresh={refresh} />
      </div>
    </div>
  );
}