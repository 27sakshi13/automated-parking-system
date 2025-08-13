import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import axios from 'axios';
import MapSearch from '../components/MapSearch';

// Helper component to update map view programmatically
function MapUpdater({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

const FindParkingPage = () => {
  const [mapCenter, setMapCenter] = useState([28.6139, 77.2090]); // Default: New Delhi
  const [mapZoom, setMapZoom] = useState(13);
  const [nearbySlots, setNearbySlots] = useState([]);
  const [searched, setSearched] = useState(false); // Track if a search has been performed

  const fetchNearbySlots = async (coords) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/slots/nearby?lat=${coords.lat}&lon=${coords.lon}`);
      setNearbySlots(response.data);
      setSearched(true); // Mark that a search was successful
    } catch (error) {
      console.error("Error fetching nearby slots:", error);
      setNearbySlots([]);
    }
  };

  const handleLocationSelect = (coords) => {
    setMapCenter([coords.lat, coords.lon]);
    setMapZoom(14); // Zoom in a bit closer on search
    fetchNearbySlots(coords);
  };

  return (
    <div className="relative h-[calc(100vh-80px)] w-full">
      <MapContainer center={mapCenter} zoom={mapZoom} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater center={mapCenter} zoom={mapZoom} />
        
        {/* Add markers for each nearby slot */}
        {nearbySlots.map(slot => {
            const [lon, lat] = slot.location.coordinates;
            return (
                <Marker key={slot.id} position={[lat, lon]}>
                   <Popup>
                     <strong>Slot {slot.number}</strong><br />
                     Price: ₹{((slot.price * 1.10) / 100).toFixed(2)}
                   </Popup>
                </Marker>
            )
        })}
      </MapContainer>
      
      <MapSearch onLocationSelect={handleLocationSelect} />

      <div className="absolute top-20 right-4 z-[1000] bg-white p-4 rounded-lg shadow-lg w-96 h-[calc(100%-100px)] overflow-y-auto">
        {nearbySlots.length > 0 ? (
          <div>
            <h3 className="font-bold mb-2 text-gray-800">{nearbySlots.length} parks nearby</h3>
            <ul>
              {nearbySlots.map(slot => {
                const displayPrice = (slot.price * 1.10) / 100;
                return (
                  <li key={slot.id} className="border-b p-3 cursor-pointer hover:bg-gray-100">
                    <p className="font-bold text-lg text-gray-900">Slot {slot.number}</p>
                    <p className="text-sm text-gray-500">Level {slot.level}</p>
                    <p className="text-green-600 font-semibold">₹{displayPrice.toFixed(2)} / hour</p>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <h3 className="font-bold text-gray-800">
            {searched ? 'No parks found in this area.' : 'Search for a location to find parks.'}
          </h3>
        )}
      </div>
    </div>
  );
};

export default FindParkingPage;