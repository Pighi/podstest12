import { useState } from "react";

export default function StudentViewPlants() {
  const [plants, setPlants] = useState([
    // Example data, replace with backend fetch later
    { plantName: "Rose", species: "Rosa", height: 15, notes: "Healthy growth" },
    { plantName: "Sunflower", species: "Helianthus", height: 25, notes: "Needs more water" }
  ]);

  return (
    <div className="min-h-screen p-10 bg-green-50">
      <h1 className="text-3xl font-bold text-green-800 mb-6">Your Added Plant Observations</h1>

      <div className="flex flex-col gap-4">
        {plants.map((plant, index) => (
          <div key={index} className="bg-white p-4 rounded-xl shadow">
            <h2 className="text-xl font-semibold text-green-700">{plant.plantName}</h2>
            <p>Species: {plant.species}</p>
            <p>Height: {plant.height} cm</p>
            <p>Notes: {plant.notes}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
