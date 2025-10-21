import React from "react";

export default function PlantCard({ plant, onSelect }) {
  return (
    <div className="bg-white p-3 rounded shadow">
      <h3 className="font-semibold">{plant.commonName}</h3>
      <div className="text-sm text-gray-600">{plant.species}</div>
      <div className="mt-2 text-sm">{plant.notes}</div>
      <div className="mt-3">
        <button onClick={onSelect} className="bg-green-600 text-white px-3 py-1 rounded">Observe / View trends</button>
      </div>
    </div>
  );
}
