import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function VehicleEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [Vehicle, setVehicle] = useState({ VehicleName: '', Details: '', VehicleStatus: '' });

  useEffect(() => {
    axios.get(`http://localhost:5000/Vehicles/${id}`).then(res => setVehicle(res.data));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:5000/Vehicles/${id}`, Vehicle);
    navigate('/dashboard');
  };

  return (
    <form onSubmit={handleUpdate}>
      <input value={Vehicle.VehicleName} onChange={e => setVehicle({ ...Vehicle, VehicleName: e.target.value })} />
      <input value={Vehicle.Details} onChange={e => setVehicle({ ...Vehicle, Details: e.target.value })} />
      <input value={Vehicle.VehicleStatus} onChange={e => setVehicle({ ...Vehicle, VehicleStatus: e.target.value })} />
      <button type="submit">Update</button>
    </form>
  );
}

export default VehicleEdit;
