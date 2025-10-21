import React, { useState, useEffect } from "react";
import axios from "axios";
import TrendsChart from "./TrendsChart";

const backendURL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function ObservationForm({ token, user, plant }) {
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [numericValue, setNumericValue] = useState("");
  const [photo, setPhoto] = useState(null);
  const [trends, setTrends] = useState([]);

  useEffect(() => {
    if (plant) fetchTrends();
  }, [plant]);

  const fetchTrends = async () => {
    const res = await axios.get(`${backendURL}/api/observations/plant/${plant.id}`, { headers: { Authorization: `Bearer ${token}` }});
    setTrends(res.data);
  };

  const submit = async (e) => {
    e?.preventDefault();
    if (!plant) return alert("Select a plant");
    const form = new FormData();
    form.append("plantId", plant.id);
    form.append("date", date || new Date().toISOString().slice(0,10));
    form.append("notes", notes);
    if (numericValue) form.append("numericValue", numericValue);
    if (photo) form.append("photo", photo);
    await axios.post(`${backendURL}/api/observations`, form, {
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" }
    });
    setNotes(""); setNumericValue(""); setPhoto(null);
    fetchTrends();
    alert("Saved");
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">Observation</h3>
      {!plant ? <div>Select a plant to add observation</div> : (
        <>
          <div className="mb-2"><b>{plant.commonName}</b></div>
          <form onSubmit={submit} className="space-y-2">
            <input type="date" className="w-full p-2 border rounded" value={date} onChange={e=>setDate(e.target.value)} />
            <input type="number" step="0.01" placeholder="Numeric (e.g., height in cm)" className="w-full p-2 border rounded" value={numericValue} onChange={e=>setNumericValue(e.target.value)} />
            <textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Notes" className="w-full p-2 border rounded" />
            <input type="file" onChange={e=>setPhoto(e.target.files[0])} />
            <div className="flex gap-2">
              <button className="bg-green-700 text-white px-3 py-1 rounded" type="submit">Save</button>
            </div>
          </form>

          <div className="mt-4">
            <h4 className="font-semibold mb-2">Trends</h4>
            <TrendsChart data={trends} />
          </div>
        </>
      )}
    </div>
  );
}
