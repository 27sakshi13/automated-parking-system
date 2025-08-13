// src/pages/AdminPage.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminPage = () => {
    const [users, setUsers] = useState([]);
    const [bookings, setBookings] = useState([]);
    const token = localStorage.getItem('token');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const usersRes = await axios.get('http://localhost:5000/api/admin/users', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                setUsers(usersRes.data);

                const bookingsRes = await axios.get('http://localhost:5000/api/admin/bookings', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                setBookings(bookingsRes.data);
            } catch (error) {
                console.error("Failed to fetch admin data", error);
            }
        };
        fetchData();
    }, [token]);

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <h2 className="text-xl font-semibold mb-2">All Users</h2>
                    <div className="bg-white p-4 rounded shadow">
                        {users.map(user => <div key={user.id}>{user.name} - {user.email}</div>)}
                    </div>
                </div>
                <div>
                    <h2 className="text-xl font-semibold mb-2">All Bookings</h2>
                    <div className="bg-white p-4 rounded shadow">
                        {bookings.map(booking => <div key={booking.id}>Booking #{booking.id} by {booking.User.name}</div>)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminPage;