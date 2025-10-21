import React, { useEffect, useState } from "react";
import axios from "axios";
import PlantCard from "./PlantCard";
import ObservationForm from "./ObservationForm";

const backendURL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Dashboard({ token, user }) {
  const [plants, setPlants] = useState([]);
  const [selectedPlant, setSelectedPlant] = useState(null);

  useEffect(() => {
    const fetchPlants = async () => {
      const res = await axios.get(`${backendURL}/api/plants`, { headers: { Authorization: `Bearer ${token}` }});
      setPlants(res.data);
    };
    fetchPlants();
  }, [token]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="md:col-span-2">
        <h2 className="text-xl font-semibold mb-3">Plants</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {plants.map(p => <PlantCard key={p.id} plant={p} onSelect={() => setSelectedPlant(p)} />)}
        </div>
      </div>
      <aside>
        <ObservationForm token={token} user={user} plant={selectedPlant} onSaved={()=>{ /* refresh if needed */ }} />
      </aside>
    </div>
  );
}
