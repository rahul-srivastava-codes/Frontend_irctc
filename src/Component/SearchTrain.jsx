import { useState } from "react";

export default function Search() {
  const trains = [
    {
      trainNo: "12301",
      trainName: "Rajdhani Express",
      from: "Delhi",
      to: "Mumbai",
      departure: "16:00",
      arrival: "08:00",
    },
    {
      trainNo: "12302",
      trainName: "Shatabdi Express",
      from: "Delhi",
      to: "Lucknow",
      departure: "06:00",
      arrival: "12:00",
    },
    {
      trainNo: "12303",
      trainName: "Vande Bharat",
      from: "Delhi",
      to: "Mumbai",
      departure: "08:00",
      arrival: "18:00",
    },
  ];

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = () => {
    const filtered = trains.filter(
      (train) =>
        train.from.toLowerCase() === from.toLowerCase() &&
        train.to.toLowerCase() === to.toLowerCase()
    );

    setResults(filtered);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Search Trains
      </h1>

      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="From"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="text"
          placeholder="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="border p-2 rounded"
        />

        <button
          onClick={handleSearch}
          className="bg-blue-900 text-white px-4 py-2 rounded"
        >
          Search
        </button>
      </div>

      <div>
        {results.length > 0 ? (
          results.map((train) => (
            <div
              key={train.trainNo}
              className="border p-4 rounded mb-4 shadow"
            >
              <h2 className="font-bold">
                {train.trainName}
              </h2>

              <p>Train No: {train.trainNo}</p>
              <p>
                {train.from} → {train.to}
              </p>
              <p>
                Departure: {train.departure}
              </p>
              <p>
                Arrival: {train.arrival}
              </p>
            </div>
          ))
        ) : (
          <p>No trains found.</p>
        )}
      </div>
    </div>
  );
}