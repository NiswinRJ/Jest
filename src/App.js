import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import VehicleForm from './components/VehicleForm';
import VehicleList from './components/VehicleList';
import VehicleEdit from './components/VehicleEdit';
import './App.css';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={
          <>
            <VehicleForm onAdd={() => window.location.reload()} />
            <VehicleList />
          </>
        } />
        <Route path="/edit/:id" element={<VehicleEdit />} />
      </Routes>
    </Router>
  );
}

export default App;
