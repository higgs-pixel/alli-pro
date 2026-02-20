import React from 'react';
import { DollarSign, ShoppingBag, Package } from 'lucide-react';

const Dashboard = () => {
    // Mock Data
    const stats = [
        { label: 'Total Sales', value: '₹12,450', icon: <DollarSign className="text-green-600" size={24} />, bg: 'bg-green-100' },
        { label: 'Total Orders', value: '24', icon: <ShoppingBag className="text-blue-600" size={24} />, bg: 'bg-blue-100' },
        { label: 'Active Products', value: '8', icon: <Package className="text-orange-600" size={24} />, bg: 'bg-orange-100' },
    ];

    const recentOrders = [
        { id: '#ORD-001', customer: 'Rahul Kumar', date: '20 Feb 2024', status: 'Pending', total: '₹450' },
        { id: '#ORD-002', customer: 'Priya Singh', date: '19 Feb 2024', status: 'Shipped', total: '₹1,200' },
        { id: '#ORD-003', customer: 'Amit Sharma', date: '18 Feb 2024', status: 'Delivered', total: '₹850' },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm flex items-center gap-4">
                        <div className={`p-3 rounded-full ${stat.bg}`}>
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-6 border-b">
                    <h2 className="text-xl font-bold text-gray-800">Recent Orders</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-700 uppercase">
                            <tr>
                                <th className="px-6 py-3">Order ID</th>
                                <th className="px-6 py-3">Customer</th>
                                <th className="px-6 py-3">Date</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map((order, index) => (
                                <tr key={index} className="border-b hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                                    <td className="px-6 py-4">{order.customer}</td>
                                    <td className="px-6 py-4">{order.date}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold
                                            ${order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                                order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                                                    'bg-green-100 text-green-800'}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">{order.total}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
