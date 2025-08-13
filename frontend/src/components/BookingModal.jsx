// src/components/BookingModal.jsx
import React from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const BookingModal = ({ slot, token, onClose, onBookingSuccess }) => {
  if (!slot) return null;

  const handlePayment = async () => {
    try {
      const decodedToken = jwtDecode(token);
      const userId = decodedToken.id;
      const amount_cents = 500; // Example: 500 paise = ₹5.00

      // 1. Create the booking in our database with 'unpaid' status
      const bookingRes = await axios.post('http://localhost:5000/api/bookings', {
        slotId: slot.id,
        userId: userId,
        startTime: new Date().toISOString(),
        endTime: new Date(new Date().getTime() + 60 * 60 * 1000).toISOString(),
        amount_cents: amount_cents
      }, { headers: { 'Authorization': `Bearer ${token}` } });

      const bookingId = bookingRes.data.booking.id;

      // 2. Create a Razorpay Order from our backend
      const orderRes = await axios.post('http://localhost:5000/api/payments/create-order', {
        amount_cents: amount_cents,
        bookingId: bookingId
      });

      const order = orderRes.data;

      // 3. Configure and open the Razorpay Checkout modal
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Automated Parking System",
        description: `Booking for Slot ${slot.number}`,
        order_id: order.id,
        handler: async function (response) {
          // 4. Verify the payment on the backend
          await axios.post('http://localhost:5000/api/payments/verify', {
            ...response,
            bookingId: bookingId
          });
          alert('Payment Successful!');
          onBookingSuccess();
        },
        prefill: {
            name: decodedToken.name || "Test User",
            email: decodedToken.email,
        },
        theme: {
            color: "#3399cc"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      console.error('Payment process error:', error);
      alert('Failed to initiate payment.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
        <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md text-gray-900">
            <h2 className="text-2xl font-bold mb-4">Book Slot: {slot.number}</h2>
            <p>Level: {slot.level}</p>
            <p className="font-bold text-lg mt-2">₹5.00</p>
            <div className="mt-6 flex justify-end gap-4">
                <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">Cancel</button>
                <button onClick={handlePayment} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Proceed to Payment</button>
            </div>
        </div>
    </div>
  );
};

export default BookingModal;