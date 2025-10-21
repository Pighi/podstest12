import { useState, useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import { Line } from "react-chartjs-2";
import "chart.js/auto";



export default function StudentAddPlant() {
    const { observations, setObservations } = useContext(StudentContext);

  const [formData, setFormData] = useState({
    plantName: "",
    species: "",
    height: "",
    notes: "",
    photo: null
  });

  // const [observations, setObservations] = useState([]);
  const [dataAdded, setDataAdded] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO: Upload to backend or cloud storage
    const newObservation = {
      ...formData,
      date: new Date().toLocaleDateString()
    };
    setObservations([...observations, newObservation]);
    setDataAdded(true);

    // Reset form
    setFormData({ plantName: "", species: "", height: "", notes: "", photo: null });
  };

  // Chart data for trends
  const chartData = {
    labels: observations.map((obs) => obs.date),
    datasets: [
      {
        label: "Plant Height (cm)",
        data: observations.map((obs) => Number(obs.height)),
        borderColor: "green",
        fill: false
      }
    ]
  };

  return (
    <div className="min-h-screen p-10 bg-green-50">
      <h1 className="text-3xl font-bold text-green-800 mb-6">Add Plant Observation</h1>

      <form className="bg-white p-6 rounded-xl shadow-md mb-6" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4">
          <input
            type="text"
            name="plantName"
            placeholder="Plant Name"
            value={formData.plantName}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="species"
            placeholder="Species"
            value={formData.species}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="number"
            name="height"
            placeholder="Height (cm)"
            value={formData.height}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <textarea
            name="notes"
            placeholder="Additional Notes"
            value={formData.notes}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="file"
            name="photo"
            onChange={handleChange}
            className="border p-2 rounded"
            accept="image/*"
          />
          <button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded mt-2">
            Save Observation
          </button>
        </div>
      </form>

      {dataAdded && observations.length > 0 && (
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">Trend Graph</h2>
          <Line data={chartData} />
        </div>
      )}
    </div>
  );
}
