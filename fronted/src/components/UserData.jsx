import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const UserData = () => {
    const [users, setUsers] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [formData, setFormData] = useState({
        fname: '',
        lname: '',
        phone: '',
        loc: '',
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        axios.get('http://localhost:5000/api/contact')
            .then((res) => setUsers(res.data.payload || []))
            .catch(() => toast.error('Error fetching users'))
            .finally(() => setLoading(false));
    };

    const handleEditClick = (user) => {
        setEditingId(user._id);
        setFormData({
            fname: user.fname,
            lname: user.lname,
            phone: user.phone,
            loc: user.loc,
        });
    };

    const handleInputChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleUpdate = async (id) => {
        if (!formData.fname || !formData.phone) {
            toast.error('First Name and Phone are required.');
            return;
        }

        axios.patch(`http://localhost:5000/api/contact/${id}`, formData)
            .then((res) => {
                const updatedUser = res.data.payload;
                const updatedList = users.map((user) =>
                    user._id === id ? updatedUser : user
                );
                setUsers(updatedList);
                setEditingId(null);
                toast.success('User updated successfully!');
            })
            .catch(() => toast.error('Update failed'));
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this contact?')) {
            axios.delete(`http://localhost:5000/api/contact/${id}`)
                .then(() => {
                    setUsers(users.filter((user) => user._id !== id));
                    toast.success('User deleted successfully!');
                })
                .catch(() => toast.error('Delete failed'));
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormData({ fname: '', lname: '', phone: '', loc: '' });
    };

    const filteredUsers = users.filter((user) =>
        `${user.fname} ${user.lname}`.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-[#e0f7fa] to-[#f3e5f5] transition-all duration-300">
            <ToastContainer position="top-right" autoClose={3000} />
            <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-10 drop-shadow">
                📋 User Data
            </h1>

            <div className="text-center mb-6">
                <input
                    type="text"
                    placeholder="🔍 Search by name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="px-4 py-2 w-72 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
            </div>

            {loading ? (
                <div className="text-center text-lg text-gray-600 font-semibold py-20">
                    ⏳ Loading...
                </div>
            ) : filteredUsers.length === 0 ? (
                <div className="text-center text-xl text-gray-500 font-medium py-20">
                    🚫 No user data found.
                </div>
            ) : (
                <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
                    {filteredUsers.map((user) => (
                        <div
                            key={user._id}
                            className="bg-white/80 backdrop-blur-md border border-white/30 rounded-2xl shadow-xl p-6 hover:scale-[1.02] hover:shadow-2xl transition-all duration-300"
                        >
                            {editingId === user._id ? (
                                <div className="space-y-3">
                                    <input
                                        name="fname"
                                        value={formData.fname}
                                        onChange={handleInputChange}
                                        placeholder="First Name"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-purple-400 focus:outline-none"
                                    />
                                    <input
                                        name="lname"
                                        value={formData.lname}
                                        onChange={handleInputChange}
                                        placeholder="Last Name"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-purple-400 focus:outline-none"
                                    />
                                    <input
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        placeholder="Phone"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-purple-400 focus:outline-none"
                                    />
                                    <input
                                        name="loc"
                                        value={formData.loc}
                                        onChange={handleInputChange}
                                        placeholder="Location"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-purple-400 focus:outline-none"
                                    />
                                    <div className="flex justify-between pt-2">
                                        <button
                                            onClick={() => handleUpdate(user._id)}
                                            className="px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition"
                                        >
                                            Save
                                        </button>
                                        <button
                                            onClick={handleCancel}
                                            className="px-4 py-2 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <h2 className="text-2xl font-semibold text-purple-800 mb-2">
                                        {user.fname} {user.lname}
                                    </h2>
                                    <p className="text-gray-600 text-sm mb-1">
                                        📞 <span className="font-medium">{user.phone}</span>
                                    </p>
                                    <p className="text-gray-500 text-sm mb-4">📍 {user.loc}</p>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => handleEditClick(user)}
                                            className="px-4 py-2 text-sm bg-yellow-500 text-white rounded-xl hover:bg-yellow-600"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(user._id)}
                                            className="px-4 py-2 text-sm bg-red-500 text-white rounded-xl hover:bg-red-600"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserData;
