import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function VehicleList() {
  const [Vehicles, setVehicles] = useState([]);

  const fetchVehicles = async () => {
    const res = await axios.get('http://localhost:5000/Vehicles');
    setVehicles(res.data);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/Vehicles/${id}`);
    fetchVehicles();
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  return (
    <div>
      <h2>Grocery List Records</h2>
      <ul>
        {Vehicles.map(c => (
          <li key={c.id}>
            {c.VehicleName} - {c.VehicleStatus}
            <Link to={`/edit/${c.id}`}>Edit</Link>
            <button onClick={() => handleDelete(c.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default VehicleList;
