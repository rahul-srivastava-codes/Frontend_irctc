import { useState } from "react";

export default function PNRStatus() {
  const [pnr, setPnr] = useState("");

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2000')",
      }}
    >
      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center text-blue-900 mb-6">
          PNR Status Enquiry
        </h1>

        <div className="flex gap-4 mb-6">
          <input
            type="text"
            value={pnr}
            onChange={(e) => setPnr(e.target.value)}
            placeholder="Enter 10 Digit PNR Number"
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600">
            Check Status
          </button>
        </div>

        {/* Sample PNR Result */}

        <div className="border rounded-xl p-6 bg-gray-50">
          <h2 className="text-xl font-semibold mb-4 text-blue-900">
            Journey Details
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <p>
              <strong>PNR:</strong> 1234567890
            </p>

            <p>
              <strong>Status:</strong>
              <span className="text-green-600 font-bold ml-1">
                Confirmed
              </span>
            </p>

            <p>
              <strong>Train:</strong> 22436 Vande Bharat Express
            </p>

            <p>
              <strong>Coach:</strong> C1
            </p>

            <p>
              <strong>Seat:</strong> 24
            </p>

            <p>
              <strong>Class:</strong> CC
            </p>

            <p>
              <strong>From:</strong> New Delhi
            </p>

            <p>
              <strong>To:</strong> Varanasi
            </p>

            <p>
              <strong>Date:</strong> 21 June 2026
            </p>

            <p>
              <strong>Passenger:</strong> Rahul Srivastava
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}