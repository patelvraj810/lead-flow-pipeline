"use client";

import { useState } from "react";

const INTEREST_OPTIONS = ["Buying", "Selling", "Renting", "Investing"];
const BUDGET_RANGES = [
  "Under $200k",
  "$200k – $400k",
  "$400k – $600k",
  "$600k – $800k",
  "$800k – $1M",
  "$1M+",
];

export default function HomePage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    property_interest: "",
    budget_range: "",
    preferred_location: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.status === "duplicate") {
        setStatus("error");
        setMessage("You're already in our system! We'll be in touch soon.");
      } else if (res.ok) {
        setStatus("success");
        setMessage("🎉 You're all set! We'll reach out within 24 hours.");
        setForm({ name: "", email: "", phone: "", property_interest: "", budget_range: "", preferred_location: "" });
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold mb-4 leading-tight">
            Find Your Dream Home,<br />We Handle the Rest
          </h1>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            From first inquiry to closing day — our AI-powered pipeline ensures no lead falls through the cracks.
          </p>
          <a
            href="#capture"
            className="inline-block bg-amber-400 text-blue-900 font-bold px-8 py-4 rounded-xl text-lg hover:bg-amber-300 transition shadow-lg"
          >
            Get Started — It&apos;s Free
          </a>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How LeadFlow Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "📝",
                title: "1. Capture",
                desc: "Fill out a quick form — we learn what you need, where, and your budget.",
              },
              {
                icon: "🤝",
                title: "2. Nurture",
                desc: "Personalized email sequences keep you informed with curated listings and tips.",
              },
              {
                icon: "📅",
                title: "3. Schedule",
                desc: "Book a consultation with a real agent when you're ready. Pay securely online.",
              },
            ].map((step) => (
              <div key={step.title} className="text-center p-6 rounded-xl bg-gray-50 border border-gray-100">
                <div className="text-5xl mb-4">{step.icon}</div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capture Form */}
      <section id="capture" className="py-16 px-6 bg-gray-50">
        <div className="max-w-lg mx-auto">
          <h2 className="text-3xl font-bold text-center mb-2">Start Your Home Search</h2>
          <p className="text-gray-600 text-center mb-8">
            Tell us what you&apos;re looking for — we&apos;ll do the heavy lifting.
          </p>

          {status === "success" ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
              <div className="text-5xl mb-4">✅</div>
              <p className="text-green-800 text-lg font-medium">{message}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="Jane Smith"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="jane@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">I&apos;m Interested In</label>
                <select
                  value={form.property_interest}
                  onChange={(e) => setForm({ ...form, property_interest: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                >
                  <option value="">Select...</option>
                  {INTEREST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt.toLowerCase()}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Budget Range</label>
                <select
                  value={form.budget_range}
                  onChange={(e) => setForm({ ...form, budget_range: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                >
                  <option value="">Select...</option>
                  {BUDGET_RANGES.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Preferred Location</label>
                <input
                  type="text"
                  value={form.preferred_location}
                  onChange={(e) => setForm({ ...form, preferred_location: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="Downtown Toronto, Midtown, etc."
                />
              </div>

              {status === "error" && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">{message}</div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
              >
                {status === "loading" ? "Submitting..." : "Start My Search →"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-6 text-center text-sm">
        <p>© 2026 LeadFlow — Real Estate Lead Pipeline</p>
        <p className="mt-1">
          <a href="/dashboard" className="text-blue-400 hover:underline">Agent Dashboard</a>
        </p>
      </footer>
    </main>
  );
}