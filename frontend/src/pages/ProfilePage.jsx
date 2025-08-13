import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('details');
  const [user, setUser] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showVehicleForm, setShowVehicleForm] = useState(false);
  const [newVehicle, setNewVehicle] = useState({ registration_number: '', nickname: '' });

  const getToken = () => localStorage.getItem('token');

  const fetchUserData = async () => {
    try {
      const token = getToken();
      if (!token) { setLoading(false); return; }
      const response = await axios.get('http://localhost:5000/api/users/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setUser(response.data);
    } catch (error) {
      console.error("Failed to fetch user data:", error);
    }
  };

  const fetchVehicles = async () => {
    try {
      const token = getToken();
      if (!token) return;
      const response = await axios.get('http://localhost:5000/api/vehicles', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setVehicles(response.data);
    } catch (error) {
      console.error("Failed to fetch vehicles:", error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await fetchUserData();
      await fetchVehicles();
      setLoading(false);
    };
    loadData();
  }, []);

  const handleVehicleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = getToken();
      await axios.post('http://localhost:5000/api/vehicles', newVehicle, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setShowVehicleForm(false);
      setNewVehicle({ registration_number: '', nickname: '' });
      fetchVehicles(); // Refresh the list of vehicles
    } catch (error) {
      console.error("Failed to add vehicle:", error);
      alert("Error: Could not add vehicle.");
    }
  };

  if (loading) {
    return <div className="text-center p-8">Loading profile...</div>;
  }

  if (!user) {
    return <div className="text-center p-8">Could not load profile. Please log in again.</div>;
  }

  return (
    <div className="bg-gray-50 py-8">
      <div className="container mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Profile</h1>
        <div className="bg-white rounded-lg shadow-md">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button onClick={() => setActiveTab('details')} className={`py-4 px-1 font-semibold ${activeTab === 'details' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}>Details</button>
              <button onClick={() => setActiveTab('settings')} className={`py-4 px-1 font-semibold ${activeTab === 'settings' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}>Settings</button>
            </nav>
          </div>
          <div className="p-6">
            {activeTab === 'details' && (
              <div className="grid md:grid-cols-2 gap-6">
                <div><label className="text-sm text-gray-500">NAME</label><input type="text" value={user.name || ''} className="w-full p-2 border bg-gray-100 rounded mt-1" readOnly/></div>
                <div><label className="text-sm text-gray-500">EMAIL ADDRESS</label><input type="email" value={user.email} className="w-full p-2 border bg-gray-100 rounded mt-1" readOnly/></div>
                <div><label className="text-sm text-gray-500">PHONE NUMBER</label><input type="text" value={user.phone || ''} className="w-full p-2 border bg-gray-100 rounded mt-1" readOnly/></div>
                <div><label className="text-sm text-gray-500">MEMBER SINCE</label><input type="text" value={new Date(user.created_at).toLocaleDateString()} className="w-full p-2 border bg-gray-100 rounded mt-1" readOnly/></div>
              </div>
            )}
            {activeTab === 'settings' && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">Vehicles</h2>
                {vehicles.length > 0 ? (
                  vehicles.map(v => (
                    <div key={v.id} className="border p-3 mb-2 rounded-lg bg-gray-50 flex justify-between items-center">
                      <span>{v.registration_number} ({v.nickname})</span>
                    </div>
                  ))
                ) : <p className="text-gray-500 mb-4">No vehicles registered.</p>}
                
                {!showVehicleForm && (
                    <button onClick={() => setShowVehicleForm(true)} className="text-blue-600 font-semibold mb-6 mt-2">+ Add a vehicle</button>
                )}

                {showVehicleForm && (
                    <form onSubmit={handleVehicleSubmit} className="mt-4 border p-4 rounded-lg bg-gray-50">
                        <h3 className="font-semibold mb-2">Add New Vehicle</h3>
                        <input type="text" value={newVehicle.registration_number} placeholder="Registration (e.g., MH 12 AB 3456)" onChange={e => setNewVehicle({...newVehicle, registration_number: e.target.value})} required className="w-full p-2 mb-2 border rounded"/>
                        <input type="text" value={newVehicle.nickname} placeholder="Nickname (e.g., My Car)" onChange={e => setNewVehicle({...newVehicle, nickname: e.target.value})} className="w-full p-2 mb-3 border rounded"/>
                        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Save Vehicle</button>
                        <button type="button" onClick={() => setShowVehicleForm(false)} className="ml-2 text-gray-600">Cancel</button>
                    </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;