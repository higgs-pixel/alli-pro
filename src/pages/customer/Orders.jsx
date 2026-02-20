import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCustomerOrders } from '../../services/orders';
import { Package, ChevronRight, Clock } from 'lucide-react';
import Header from '../../components/layout/Header';

const CustomerOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        // Mock customer ID
        const data = await getCustomerOrders('cust1');
        setOrders(data);
        setLoading(false);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return 'text-yellow-600 bg-yellow-50 border-yellow-100';
            case 'Processing': return 'text-blue-600 bg-blue-50 border-blue-100';
            case 'Shipped': return 'text-purple-600 bg-purple-50 border-purple-100';
            case 'Delivered': return 'text-green-600 bg-green-50 border-green-100';
            default: return 'text-gray-600 bg-gray-50 border-gray-100';
        }
    };

    return (
        <div className="min-h-screen bg-soft-cream flex flex-col">
            <Header />
            <div className="max-w-screen-xl mx-auto px-4 py-8 mt-16 w-full">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">My Orders</h1>

                {loading ? (
                    <div className="text-center py-12">Loading orders...</div>
                ) : (
                    <div className="space-y-6">
                        {orders.length > 0 ? orders.map((order) => (
                            <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
                                <div className="p-6 border-b bg-gray-50 flex flex-wrap gap-4 justify-between items-center text-sm">
                                    <div className="space-y-1">
                                        <p className="text-gray-500">Order Placed</p>
                                        <p className="font-medium text-gray-900">{order.date}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-gray-500">Total</p>
                                        <p className="font-medium text-gray-900">₹{order.total}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-gray-500">Ship To</p>
                                        <p className="font-medium text-gray-900 group relative cursor-pointer">
                                            {order.customerName}
                                            <span className="absolute hidden group-hover:block bg-gray-800 text-white text-xs p-2 rounded -bottom-8 left-0 whitespace-nowrap z-10">{order.shippingAddress}</span>
                                        </p>
                                    </div>
                                    <div className="flex-grow md:flex-grow-0">
                                        <p className="text-gray-500 mb-1">Order # {order.id}</p>
                                        <Link
                                            to={`/customer/orders/${order.id}`}
                                            className="text-terracotta hover:underline font-medium text-sm flex items-center gap-1"
                                        >
                                            View Order Details
                                        </Link>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                                        <div className="flex-grow space-y-4">
                                            <h3 className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(order.status)}`}>
                                                <Package size={16} />
                                                {order.status}
                                            </h3>
                                            <div className="space-y-3">
                                                {order.items.map((item, idx) => (
                                                    <div key={idx} className="flex gap-4 items-center">
                                                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                                                        <div>
                                                            <p className="font-medium text-gray-900">{item.name}</p>
                                                            <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <Link
                                                to={`/customer/orders/${order.id}`}
                                                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                                            >
                                                Track Package <ChevronRight size={16} />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )) : (
                            <div className="text-center py-12 bg-white rounded-xl shadow-sm">
                                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
                                <p className="text-gray-500 mb-6">Looks like you haven't bought anything yet.</p>
                                <Link to="/products" className="bg-terracotta text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition">
                                    Start Shopping
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CustomerOrders;
