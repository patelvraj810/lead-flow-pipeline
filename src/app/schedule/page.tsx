"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const TIME_SLOTS = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM",
];

const APPOINTMENT_TYPES = [
  { value: "consultation", label: "Consultation (Free Consult)", price: "$49" },
  { value: "viewing", label: "Property Viewing", price: "Free" },
  { value: "follow_up", label: "Follow-up Meeting", price: "Free" },
];

function getNextWeekdays(): Date[] {
  const days: Date[] = [];
  const today = new Date();
  for (let i = 1; i <= 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (d.getDay() !== 0 && d.getDay() !== 6) {
      days.push(d);
    }
    if (days.length >= 10) break;
  }
  return days;
}

function ScheduleForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState({
    lead_id: "",
    name: "",
    email: "",
    agent_name: "Agent",
    type: "consultation",
    date: "",
    time: "",
    notes: "",
  });
  const [dates] = useState(getNextWeekdays());
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const leadId = searchParams.get("lead_id") || "";
    const name = searchParams.get("name") || "";
    const email = searchParams.get("email") || "";
    setForm((prev) => ({ ...prev, lead_id: leadId, name, email }));
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.date || !form.time) {
      setStatus("error");
      setMessage("Please select a date and time.");
      return;
    }

    setStatus("loading");

    try {
      const [hours, minutes] = form.time.includes(":")
        ? form.time.split(":").map(Number)
        : [0, 0];
      const [year, month, day] = form.date.split("-").map(Number);
      const scheduledAt = new Date(year, month - 1, day, hours, minutes, 0).toISOString();

      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lead_id: form.lead_id || undefined,
          agent_name: form.agent_name,
          scheduled_at: scheduledAt,
          type: form.type,
          notes: form.notes || undefined,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        if (data.checkout_url) {
          setCheckoutUrl(data.checkout_url);
          setMessage("Appointment booked! Complete payment to confirm.");
        } else {
          setMessage("Appointment booked successfully!");
        }
      } else {
        setStatus("error");
        setMessage(data.error || "Failed to book appointment.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  const selectedType = APPOINTMENT_TYPES.find((t) => t.value === form.type);

  if (status === "success") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">📅</div>
          <h2 className="text-2xl font-bold mb-2">Appointment Booked!</h2>
          <p className="text-gray-600 mb-6">{message}</p>
          {checkoutUrl && (
            <a
              href={checkoutUrl}
              className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Complete Payment — {selectedType?.price}
            </a>
          )}
          <div className="mt-4">
            <a href="/dashboard" className="text-blue-600 hover:underline text-sm">
              ← Back to Dashboard
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold">Schedule Appointment</h1>
          <a href="/dashboard" className="text-sm text-blue-600 hover:underline">
            ← Dashboard
          </a>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-5 bg-white p-8 rounded-xl shadow-lg border border-gray-100">
          {/* Type */}
          <div>
            <label className="block text-sm font-medium mb-1">Appointment Type</label>
            <div className="grid grid-cols-3 gap-2">
              {APPOINTMENT_TYPES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setForm({ ...form, type: t.value })}
                  className={`p-3 rounded-lg border text-sm font-medium transition ${
                    form.type === t.value
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div>{t.label}</div>
                  <div className="text-xs text-gray-500 mt-1">{t.price}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Name & Email */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                placeholder="Jane Smith"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                placeholder="jane@example.com"
              />
            </div>
          </div>

          {/* Date Picker */}
          <div>
            <label className="block text-sm font-medium mb-2">Select Date</label>
            <div className="grid grid-cols-5 gap-2">
              {dates.map((d) => {
                const dateStr = d.toISOString().split("T")[0];
                const dayName = d.toLocaleDateString("en-US", { weekday: "short" });
                const dayNum = d.getDate();
                const month = d.toLocaleDateString("en-US", { month: "short" });
                return (
                  <button
                    key={dateStr}
                    type="button"
                    onClick={() => setForm({ ...form, date: dateStr })}
                    className={`p-2 rounded-lg border text-center transition ${
                      form.date === dateStr
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="text-xs text-gray-500">{dayName}</div>
                    <div className="text-lg font-bold">{dayNum}</div>
                    <div className="text-xs text-gray-500">{month}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Picker */}
          {form.date && (
            <div>
              <label className="block text-sm font-medium mb-2">Select Time</label>
              <div className="grid grid-cols-4 gap-2">
                {TIME_SLOTS.map((slot) => {
                  const [time, period] = slot.split(" ");
                  const [h, m] = time.split(":").map(Number);
                  const hour24 = period === "PM" && h !== 12 ? h + 12 : h === 12 && period === "AM" ? 0 : h;
                  const timeValue = `${hour24.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setForm({ ...form, time: timeValue })}
                      className={`p-2 rounded-lg border text-sm font-medium transition ${
                        form.time === timeValue
                          ? "border-blue-500 bg-blue-50 text-blue-700"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Agent Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Agent Name</label>
            <input
              type="text"
              value={form.agent_name}
              onChange={(e) => setForm({ ...form, agent_name: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              placeholder="Agent name"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium mb-1">Notes (optional)</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              rows={2}
              placeholder="Any details about the appointment..."
            />
          </div>

          {status === "error" && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">{message}</div>
          )}

          <button
            type="submit"
            disabled={status === "loading" || !form.date || !form.time}
            className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {status === "loading" ? "Booking..." : `Book ${selectedType?.label || "Appointment"}`}
          </button>

          {form.type === "consultation" && (
            <p className="text-center text-xs text-gray-500">
              💳 You&apos;ll be redirected to Stripe to complete the $49 consultation payment.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default function SchedulePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ScheduleForm />
    </Suspense>
  );
}