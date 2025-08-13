import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookingModal from './BookingModal';

const ParkingMap = ({ token }) => {
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const fetchSlots = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/slots');
      setSlots(response.data);
    } catch (error) {
      console.error("Error fetching parking slots:", error);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  const handleSlotClick = (slot) => {
    if (slot.status === 'available') {
      setSelectedSlot(slot);
    }
  };

  const handleCloseModal = () => {
    setSelectedSlot(null);
  };

  const handleBookingSuccess = () => {
    setSelectedSlot(null);
    fetchSlots();
  };

  return (
    <>
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Parking Availability</h2>
        <div className="grid grid-cols-5 md:grid-cols-10 gap-4">
          {slots.map((slot) => (
            <div
              key={slot.id}
              onClick={() => handleSlotClick(slot)}
              className={`p-4 rounded-lg text-center font-bold text-white transition-transform transform hover:scale-110
                ${slot.status === 'available' ? 'bg-green-500 cursor-pointer' : ''}
                ${slot.status === 'occupied' ? 'bg-red-500 cursor-not-allowed' : ''}
                ${slot.status === 'reserved' ? 'bg-yellow-500 cursor-not-allowed' : ''}
              `}
            >
              {slot.number}
            </div>
          ))}
        </div>
      </div>

      <BookingModal
        slot={selectedSlot}
        token={token}
        onClose={handleCloseModal}
        onBookingSuccess={handleBookingSuccess}
      />
    </>
  );
};

export default ParkingMap;