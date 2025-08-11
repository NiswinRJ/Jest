import React, { useState } from 'react';
import axios from 'axios';

function VehicleForm({ onAdd }) {
  const [Vehicle, setVehicle] = useState({
    VehicleName: '',
    Details: '',
    VehicleStatus: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (Vehicle.VehicleName.length < 5) return alert('Name must be at least 5 characters');
    await axios.post('http://localhost:5000/Vehicles', Vehicle);
    onAdd();
    setVehicle({ VehicleName: '', Details: '', VehicleStatus: '' });
  };

  return (
    <><h1>Grocery Form</h1><form onSubmit={handleSubmit}>
          <input
              placeholder="Product Name"
              value={Vehicle.VehicleName}
              onChange={e => setVehicle({ ...Vehicle, VehicleName: e.target.value })}
              required />
          <input
              placeholder="Details"
              value={Vehicle.Details}
              onChange={e => setVehicle({ ...Vehicle, Details: e.target.value })}
              required />
          {/* <select
              value={Vehicle.VehicleStatus}
              onChange={e => setVehicle({ ...Vehicle, VehicleStatus: e.target.value })}
              required
          >
              <option value="">Insurance Status</option>
              <option value="Insurance Valid">Insurance Valid</option>
              <option value="Insurance Lapsed">Insurance Lapsed</option>
              <option value="Insurance Lapsed">Insurance Pending</option>

          </select> */}

          <input
              placeholder="Price"
              value={Vehicle.VehicleStatus}
              onChange={e => setVehicle({ ...Vehicle, VehicleStatus: e.target.value })}
              required />
          <button type="submit">Add Product</button>
      </form></>
  
  );
}

export default VehicleForm;
