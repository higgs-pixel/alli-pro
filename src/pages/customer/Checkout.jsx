import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import { useCart } from '../../context/CartContext';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        city: '',
        pincode: '',
        phone: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, you would verify payment here
        // For MVP, we simulate a successful order
        alert('Order Placed Successfully!');
        clearCart();
        navigate('/');
    };

    if (cart.items.length === 0) {
        return (
            <div className="min-h-screen bg-soft-cream flex flex-col">
                <Header />
                <div className="flex-grow flex items-center justify-center mt-16 text-xl">
                    Cart is empty. Redirecting...
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-soft-cream flex flex-col">
            <Header />
            <div className="max-w-screen-xl mx-auto px-4 py-8 mt-16 w-full">
                <h1 className="text-3xl font-bold text-deep-green mb-8">Checkout</h1>
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Shipping Form */}
                    <div className="lg:w-2/3 bg-white rounded-lg shadow-sm p-6">
                        <h2 className="text-xl font-bold text-gray-800 mb-6">Shipping Information</h2>
                        <form onSubmit={handleSubmit} id="checkout-form" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-gray-700 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-terracotta focus:border-terracotta"
                                    required
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-gray-700 mb-2">Address</label>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-terracotta focus:border-terracotta"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 mb-2">City</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-terracotta focus:border-terracotta"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 mb-2">Pincode</label>
                                <input
                                    type="text"
                                    name="pincode"
                                    value={formData.pincode}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-terracotta focus:border-terracotta"
                                    required
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-gray-700 mb-2">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-terracotta focus:border-terracotta"
                                    required
                                />
                            </div>
                        </form>
                    </div>

                    {/* Order Summary & Payment */}
                    <div className="lg:w-1/3 bg-white rounded-lg shadow-sm p-6 h-fit">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
                        <div className="space-y-2 mb-4">
                            {cart.items.map(item => (
                                <div key={item.id} className="flex justify-between text-sm">
                                    <span>{item.name} x {item.quantity}</span>
                                    <span>₹{item.price * item.quantity}</span>
                                </div>
                            ))}
                        </div>
                        <hr className="my-4" />
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-600">Subtotal</span>
                            <span className="font-medium">₹{cartTotal}</span>
                        </div>
                        <div className="flex justify-between mb-4">
                            <span className="text-gray-600">Shipping</span>
                            <span className="font-medium">₹50</span>
                        </div>
                        <div className="flex justify-between mb-6 text-lg font-bold text-deep-green">
                            <span>Total Payable</span>
                            <span>₹{cartTotal + 50}</span>
                        </div>

                        <button
                            type="submit"
                            form="checkout-form"
                            className="w-full bg-deep-green text-white py-3 rounded-lg hover:bg-green-900 transition font-semibold"
                        >
                            Place Order (Cash on Delivery)
                        </button>
                        <p className="mt-2 text-xs text-center text-gray-400">Secure Payment Gateway Integration Placeholder</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
