import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import { useCart } from '../../context/CartContext';
import { Trash2, ArrowLeft } from 'lucide-react';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-soft-cream flex flex-col">
            <Header />
            <div className="max-w-screen-xl mx-auto px-4 py-8 mt-16 w-full">
                <Link to="/products" className="inline-flex items-center text-gray-600 hover:text-terracotta mb-6">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Continue Shopping
                </Link>

                <h1 className="text-3xl font-bold text-deep-green mb-8">Shopping Cart</h1>

                {cart.items.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-lg shadow-sm">
                        <p className="text-xl text-gray-500 mb-4">Your cart is empty.</p>
                        <Link to="/products" className="bg-terracotta text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition">
                            Browse Products
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Cart Items */}
                        <div className="lg:w-2/3 bg-white rounded-lg shadow-sm p-6">
                            {cart.items.map(item => (
                                <div key={item.id} className="flex items-center py-4 border-b last:border-0">
                                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
                                    <div className="flex-grow ml-4">
                                        <Link to={`/products/${item.id}`} className="font-semibold text-gray-800 hover:text-terracotta">
                                            {item.name}
                                        </Link>
                                        <p className="text-sm text-gray-500">₹{item.price}</p>
                                    </div>
                                    <div className="flex items-center mr-4">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="px-2 py-1 border rounded hover:bg-gray-100"
                                            disabled={item.quantity <= 1}
                                        >-</button>
                                        <span className="mx-3 w-4 text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="px-2 py-1 border rounded hover:bg-gray-100"
                                        >+</button>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className="lg:w-1/3 bg-white rounded-lg shadow-sm p-6 h-fit">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
                            <div className="flex justify-between mb-2">
                                <span className="text-gray-600">Subtotal</span>
                                <span className="font-medium">₹{cartTotal}</span>
                            </div>
                            <div className="flex justify-between mb-4">
                                <span className="text-gray-600">Shipping (Estimated)</span>
                                <span className="font-medium">₹50</span>
                            </div>
                            <hr className="my-4" />
                            <div className="flex justify-between mb-6 text-lg font-bold text-deep-green">
                                <span>Total</span>
                                <span>₹{cartTotal + 50}</span>
                            </div>
                            <button
                                onClick={() => navigate('/checkout')}
                                className="w-full bg-terracotta text-white py-3 rounded-lg hover:bg-orange-600 transition font-semibold"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
