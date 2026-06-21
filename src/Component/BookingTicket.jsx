import { useState } from "react";

export default function BookingTicketSearch() {
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    journeyDate: "",
    travelClass: "All Classes",
    quota: "GENERAL",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Searching trains:", formData);

    // API call goes here
    // fetch("/api/search", { method: "POST", body: JSON.stringify(formData) })
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex justify-center items-center"
      style={{
        backgroundImage:
          "url('https://media.gettyimages.com/id/2218248386/photo/a-decorated-vande-bharat-express-train-is-pictured-at-the-srinagar-railway-station-ahead-of.jpg?s=612x612&w=0&k=20&c=da2sxQhHaYlV7ojtPKyJmjBuThGWhI39fDAEftec9dc=')",
      }}
    >
      <div className="bg-white/90 p-8 rounded-lg shadow-xl w-[900px]">
        <h1 className="text-4xl font-bold text-center text-blue-900 mb-8">
          BOOK TICKET
        </h1>

        <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-6">
          
          {/* From */}
          <div>
            <label>From</label>
            <input
              type="text"
              name="from"
              value={formData.from}
              onChange={handleChange}
              placeholder="Enter Source Station"
              className="w-full border p-3 rounded"
            />
          </div>

          {/* To */}
          <div>
            <label>To</label>
            <input
              type="text"
              name="to"
              value={formData.to}
              onChange={handleChange}
              placeholder="Enter Destination Station"
              className="w-full border p-3 rounded"
            />
          </div>

          {/* Journey Date */}
          <div>
            <label>Date of Journey</label>
            <input
              type="date"
              name="journeyDate"
              value={formData.journeyDate}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />
          </div>

          {/* Class */}
          <div>
            <label>Class</label>
            <select
              name="travelClass"
              value={formData.travelClass}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            >
              <option>All Classes</option>
              <option>Sleeper (SL)</option>
              <option>Third AC (3A)</option>
              <option>Second AC (2A)</option>
              <option>First AC (1A)</option>
              <option>Chair Car (CC)</option>
            </select>
          </div>

          {/* Quota */}
          <div>
            <label>Quota</label>
            <select
              name="quota"
              value={formData.quota}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            >
              <option>GENERAL</option>
              <option>TATKAL</option>
              <option>LADIES</option>
              <option>PREMIUM TATKAL</option>
            </select>
          </div>
        </div>

        <div className="text-center mt-8">
          <button
            type="submit"
            className="bg-orange-500 text-white px-8 py-3 rounded hover:bg-orange-600"
          >
            Search Trains
          </button>
        </div>
      </form>
      </div>
</div>
  );
}



 