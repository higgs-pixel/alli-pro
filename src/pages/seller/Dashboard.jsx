import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
    DollarSign, ShoppingBag, Package, PlusCircle, 
    TrendingUp, BarChart3, Eye, Edit2, Trash2,
    Package as PackageIcon, Truck, CheckCircle, Clock,
    ArrowRight, TrendingDown, Users
} from 'lucide-react';
import { getSellerOrders, getOrderById } from '../../services/orders';
import { products } from '../../utils/mockData';
import ProductUpload from './ProductUpload';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    
    // Mock seller ID - in real app, get from auth context
    const sellerId = 'seller1';
    const myProducts = products.filter(p => p.sellerId === sellerId);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            const data = await getSellerOrders(sellerId);
            setOrders(data);
        } catch (error) {
            console.error("Failed to load orders", error);
        } finally {
            setLoading(false);
        }
    };

    const handleViewOrder = async (orderId) => {
        const order = await getOrderById(orderId);
        setSelectedOrder(order);
    };

    // Calculate stats
    const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    const activeProducts = myProducts.length;
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const shippedOrders = orders.filter(o => o.status === 'Shipped').length;
    const deliveredOrders = orders.filter(o => o.status === 'Delivered').length;

    // Analysis data
    const categorySales = {};
    orders.forEach(order => {
        order.items.forEach(item => {
            const product = products.find(p => p.name === item.name);
            if (product) {
                categorySales[product.category] = (categorySales[product.category] || 0) + item.price * item.quantity;
            }
        });
    });

    const topProducts = myProducts.map(product => {
        const productOrders = orders.filter(order => 
            order.items.some(item => item.name === product.name)
        );
        const totalSold = productOrders.reduce((sum, order) => {
            const item = order.items.find(i => i.name === product.name);
            return sum + (item ? item.quantity : 0);
        }, 0);
        return { ...product, totalSold, revenue: totalSold * product.price };
    }).sort((a, b) => b.totalSold - a.totalSold).slice(0, 5);

    const stats = [
        { label: 'Total Sales', value: `₹${totalSales.toLocaleString()}`, icon: <DollarSign className="text-green-600" size={24} />, bg: 'bg-green-100' },
        { label: 'Total Orders', value: totalOrders.toString(), icon: <ShoppingBag className="text-blue-600" size={24} />, bg: 'bg-blue-100' },
        { label: 'Active Products', value: activeProducts.toString(), icon: <Package className="text-orange-600" size={24} />, bg: 'bg-orange-100' },
        { label: 'Pending Orders', value: pendingOrders.toString(), icon: <Clock className="text-yellow-600" size={24} />, bg: 'bg-yellow-100' },
    ];

    const tabs = [
        { id: 'overview', label: 'Overview', icon: <BarChart3 size={18} /> },
        { id: 'sell', label: 'Sell Product', icon: <PlusCircle size={18} /> },
        { id: 'products', label: 'My Products', icon: <Package size={18} /> },
        { id: 'tracking', label: 'Tracking', icon: <Truck size={18} /> },
        { id: 'analysis', label: 'Analysis', icon: <TrendingUp size={18} /> },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'Processing': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'Shipped': return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'Delivered': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const trackingSteps = [
        { status: 'Placed', icon: <PackageIcon size={20} />, label: 'Order Placed' },
        { status: 'Processing', icon: <PackageIcon size={20} />, label: 'Processing' },
        { status: 'Shipped', icon: <Truck size={20} />, label: 'Shipped' },
        { status: 'Delivered', icon: <CheckCircle size={20} />, label: 'Delivered' }
    ];

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Seller Dashboard</h1>
                <p className="text-gray-600">Manage your products, orders, and track your sales</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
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

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-sm mb-6">
                <div className="border-b border-gray-200">
                    <nav className="flex overflow-x-auto">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => {
                                    setActiveTab(tab.id);
                                    setSelectedOrder(null);
                                }}
                                className={`flex items-center gap-2 px-6 py-4 font-medium text-sm transition-colors whitespace-nowrap ${
                                    activeTab === tab.id
                                        ? 'text-terracotta border-b-2 border-terracotta bg-orange-50'
                                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                }`}
                            >
                                {tab.icon}
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Tab Content */}
                <div className="p-6">
                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Orders</h2>
                                <div className="bg-gray-50 rounded-lg overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left text-sm text-gray-600">
                                            <thead className="bg-gray-100 text-gray-700 uppercase">
                                                <tr>
                                                    <th className="px-6 py-3">Order ID</th>
                                                    <th className="px-6 py-3">Customer</th>
                                                    <th className="px-6 py-3">Date</th>
                                                    <th className="px-6 py-3">Status</th>
                                                    <th className="px-6 py-3">Total</th>
                                                    <th className="px-6 py-3 text-right">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {orders.slice(0, 5).map((order) => (
                                                    <tr key={order.id} className="border-b hover:bg-white">
                                                        <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                                                        <td className="px-6 py-4">{order.customerName}</td>
                                                        <td className="px-6 py-4">{order.date}</td>
                                                        <td className="px-6 py-4">
                                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                                                                {order.status}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 font-semibold">₹{order.total}</td>
                                                        <td className="px-6 py-4 text-right">
                                                            <button
                                                                onClick={() => {
                                                                    setSelectedOrder(order);
                                                                    setActiveTab('tracking');
                                                                }}
                                                                className="text-terracotta hover:text-orange-600 font-medium text-sm"
                                                            >
                                                                Track <ArrowRight className="inline w-4 h-4" />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                        {orders.length === 0 && (
                                            <div className="p-8 text-center text-gray-500">
                                                No orders yet. Start selling to see orders here!
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-gray-50 rounded-lg p-6">
                                    <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
                                    <div className="space-y-3">
                                        <Link
                                            to="/seller/products/add"
                                            className="flex items-center justify-between p-4 bg-white rounded-lg hover:bg-orange-50 transition border border-gray-200"
                                        >
                                            <div className="flex items-center gap-3">
                                                <PlusCircle className="text-terracotta" size={20} />
                                                <span className="font-medium text-gray-800">Add New Product</span>
                                            </div>
                                            <ArrowRight className="text-gray-400" size={18} />
                                        </Link>
                                        <button
                                            onClick={() => setActiveTab('products')}
                                            className="w-full flex items-center justify-between p-4 bg-white rounded-lg hover:bg-orange-50 transition border border-gray-200"
                                        >
                                            <div className="flex items-center gap-3">
                                                <Package className="text-blue-600" size={20} />
                                                <span className="font-medium text-gray-800">View My Products</span>
                                            </div>
                                            <ArrowRight className="text-gray-400" size={18} />
                                        </button>
                                        <button
                                            onClick={() => setActiveTab('analysis')}
                                            className="w-full flex items-center justify-between p-4 bg-white rounded-lg hover:bg-orange-50 transition border border-gray-200"
                                        >
                                            <div className="flex items-center gap-3">
                                                <TrendingUp className="text-green-600" size={20} />
                                                <span className="font-medium text-gray-800">View Analytics</span>
                                            </div>
                                            <ArrowRight className="text-gray-400" size={18} />
                                        </button>
                                    </div>
                                </div>

                                <div className="bg-gray-50 rounded-lg p-6">
                                    <h3 className="text-lg font-bold text-gray-800 mb-4">Order Status Summary</h3>
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                                            <span className="text-gray-600">Pending</span>
                                            <span className="font-bold text-yellow-600">{pendingOrders}</span>
                                        </div>
                                        <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                                            <span className="text-gray-600">Shipped</span>
                                            <span className="font-bold text-purple-600">{shippedOrders}</span>
                                        </div>
                                        <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                                            <span className="text-gray-600">Delivered</span>
                                            <span className="font-bold text-green-600">{deliveredOrders}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Sell Product Tab */}
                    {activeTab === 'sell' && (
                        <div>
                            <ProductUpload />
                        </div>
                    )}

                    {/* My Products Tab */}
                    {activeTab === 'products' && (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-gray-800">My Products</h2>
                                <Link
                                    to="/seller/products/add"
                                    className="flex items-center gap-2 bg-terracotta text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
                                >
                                    <PlusCircle size={20} />
                                    <span>Add New</span>
                                </Link>
                            </div>

                            <div className="bg-gray-50 rounded-lg overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm text-gray-600">
                                        <thead className="bg-gray-100 text-gray-700 uppercase">
                                            <tr>
                                                <th className="px-6 py-3">Product</th>
                                                <th className="px-6 py-3">Category</th>
                                                <th className="px-6 py-3">Price</th>
                                                <th className="px-6 py-3">Stock</th>
                                                <th className="px-6 py-3 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {myProducts.map((product) => (
                                                <tr key={product.id} className="border-b hover:bg-white">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-4">
                                                            <img
                                                                src={product.image}
                                                                alt={product.name}
                                                                className="w-16 h-16 rounded-lg object-cover"
                                                            />
                                                            <div>
                                                                <span className="font-medium text-gray-900 block">{product.name}</span>
                                                                <span className="text-xs text-gray-500 line-clamp-1">{product.description}</span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">
                                                            {product.category}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 font-semibold text-gray-900">₹{product.price}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                                                            product.stock > 10 ? 'bg-green-100 text-green-700' : 
                                                            product.stock > 0 ? 'bg-yellow-100 text-yellow-700' : 
                                                            'bg-red-100 text-red-700'
                                                        }`}>
                                                            {product.stock} units
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex justify-end gap-3">
                                                            <button className="text-blue-500 hover:text-blue-700" title="View">
                                                                <Eye size={18} />
                                                            </button>
                                                            <button className="text-gray-500 hover:text-gray-700" title="Edit">
                                                                <Edit2 size={18} />
                                                            </button>
                                                            <button className="text-red-500 hover:text-red-700" title="Delete">
                                                                <Trash2 size={18} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                {myProducts.length === 0 && (
                                    <div className="p-8 text-center text-gray-500">
                                        No products found. Start by adding one!
                                        <Link to="/seller/products/add" className="block mt-4 text-terracotta hover:underline">
                                            Add Your First Product
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Tracking Tab */}
                    {activeTab === 'tracking' && (
                        <div>
                            <h2 className="text-xl font-bold text-gray-800 mb-6">Order Tracking</h2>
                            
                            {selectedOrder ? (
                                <div className="space-y-6">
                                    <button
                                        onClick={() => setSelectedOrder(null)}
                                        className="text-terracotta hover:text-orange-600 font-medium text-sm mb-4 inline-flex items-center gap-2"
                                    >
                                        ← Back to Orders List
                                    </button>

                                    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
                                        <div className="p-6 border-b bg-gray-50 flex justify-between items-center">
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-800">Order #{selectedOrder.id}</h3>
                                                <p className="text-sm text-gray-500">Placed on {selectedOrder.date}</p>
                                            </div>
                                            <span className="px-4 py-2 bg-terracotta text-white text-sm font-medium rounded-full">
                                                Total: ₹{selectedOrder.total}
                                            </span>
                                        </div>

                                        {/* Progress Bar */}
                                        <div className="p-8">
                                            <div className="relative">
                                                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
                                                    <div
                                                        style={{ width: `${((trackingSteps.findIndex(s => s.status === selectedOrder.status) + 1) / trackingSteps.length) * 100}%` }}
                                                        className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-terracotta transition-all duration-500"
                                                    ></div>
                                                </div>
                                                <div className="flex justify-between">
                                                    {trackingSteps.map((step, index) => {
                                                        const isCompleted = index <= trackingSteps.findIndex(s => s.status === selectedOrder.status);
                                                        const isCurrent = step.status === selectedOrder.status;
                                                        const timelineEvent = selectedOrder.timeline?.find(t => t.status === step.status);

                                                        return (
                                                            <div key={index} className={`flex flex-col items-center ${isCompleted ? 'text-terracotta' : 'text-gray-400'}`}>
                                                                <div className={`
                                                                    flex items-center justify-center w-10 h-10 rounded-full mb-2 
                                                                    ${isCompleted ? 'bg-terracotta text-white shadow-lg scale-110' : 'bg-gray-200 text-gray-500'}
                                                                    transition-all duration-300
                                                                `}>
                                                                    {step.icon}
                                                                </div>
                                                                <span className={`text-xs font-semibold ${isCompleted ? 'text-gray-800' : 'text-gray-400'}`}>
                                                                    {step.label}
                                                                </span>
                                                                {timelineEvent && (
                                                                    <span className="text-[10px] text-gray-500 mt-1 max-w-[100px] text-center">
                                                                        {timelineEvent.date}
                                                                    </span>
                                                                )}
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                                            <h3 className="text-lg font-bold text-gray-800 mb-4">Items in Order</h3>
                                            <div className="space-y-4">
                                                {selectedOrder.items.map((item, idx) => (
                                                    <div key={idx} className="flex gap-4 border-b pb-4 last:border-0 last:pb-0">
                                                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                                                        <div className="flex-1">
                                                            <p className="font-medium text-gray-900">{item.name}</p>
                                                            <p className="text-sm text-gray-500">Qty: {item.quantity} x ₹{item.price}</p>
                                                            <p className="font-semibold text-terracotta">₹{item.quantity * item.price}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                                            <h3 className="text-lg font-bold text-gray-800 mb-4">Delivery Details</h3>
                                            <div className="space-y-4">
                                                <div>
                                                    <h4 className="text-sm font-medium text-gray-500 mb-1">Customer Name</h4>
                                                    <p className="text-gray-800">{selectedOrder.customerName}</p>
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-medium text-gray-500 mb-1">Shipping Address</h4>
                                                    <p className="text-gray-800">{selectedOrder.shippingAddress}</p>
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-medium text-gray-500 mb-1">Order Status</h4>
                                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(selectedOrder.status)}`}>
                                                        {selectedOrder.status}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-gray-50 rounded-lg overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left text-sm text-gray-600">
                                            <thead className="bg-gray-100 text-gray-700 uppercase">
                                                <tr>
                                                    <th className="px-6 py-3">Order ID</th>
                                                    <th className="px-6 py-3">Customer</th>
                                                    <th className="px-6 py-3">Date</th>
                                                    <th className="px-6 py-3">Status</th>
                                                    <th className="px-6 py-3">Total</th>
                                                    <th className="px-6 py-3 text-right">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {orders.map((order) => (
                                                    <tr key={order.id} className="border-b hover:bg-white">
                                                        <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                                                        <td className="px-6 py-4">{order.customerName}</td>
                                                        <td className="px-6 py-4">{order.date}</td>
                                                        <td className="px-6 py-4">
                                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                                                                {order.status}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 font-semibold">₹{order.total}</td>
                                                        <td className="px-6 py-4 text-right">
                                                            <button
                                                                onClick={() => handleViewOrder(order.id)}
                                                                className="text-terracotta hover:text-orange-600 font-medium text-sm"
                                                            >
                                                                Track Order
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    {orders.length === 0 && (
                                        <div className="p-8 text-center text-gray-500">
                                            No orders to track yet.
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Analysis Tab */}
                    {activeTab === 'analysis' && (
                        <div className="space-y-6">
                            <h2 className="text-xl font-bold text-gray-800">Sales Analysis & Demand Insights</h2>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm text-green-700 font-medium">Total Revenue</span>
                                        <TrendingUp className="text-green-600" size={20} />
                                    </div>
                                    <h3 className="text-3xl font-bold text-green-800">₹{totalSales.toLocaleString()}</h3>
                                    <p className="text-xs text-green-600 mt-2">From {totalOrders} orders</p>
                                </div>

                                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm text-blue-700 font-medium">Average Order Value</span>
                                        <DollarSign className="text-blue-600" size={20} />
                                    </div>
                                    <h3 className="text-3xl font-bold text-blue-800">
                                        ₹{totalOrders > 0 ? Math.round(totalSales / totalOrders) : 0}
                                    </h3>
                                    <p className="text-xs text-blue-600 mt-2">Per order</p>
                                </div>

                                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm text-purple-700 font-medium">Conversion Rate</span>
                                        <Users className="text-purple-600" size={20} />
                                    </div>
                                    <h3 className="text-3xl font-bold text-purple-800">
                                        {activeProducts > 0 ? Math.round((totalOrders / activeProducts) * 10) : 0}%
                                    </h3>
                                    <p className="text-xs text-purple-600 mt-2">Orders per product</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                                    <h3 className="text-lg font-bold text-gray-800 mb-4">Sales by Category</h3>
                                    <div className="space-y-4">
                                        {Object.entries(categorySales).length > 0 ? (
                                            Object.entries(categorySales)
                                                .sort((a, b) => b[1] - a[1])
                                                .map(([category, sales]) => (
                                                    <div key={category}>
                                                        <div className="flex justify-between items-center mb-2">
                                                            <span className="text-sm font-medium text-gray-700">{category}</span>
                                                            <span className="text-sm font-bold text-gray-900">₹{sales.toLocaleString()}</span>
                                                        </div>
                                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                                            <div
                                                                className="bg-terracotta h-2 rounded-full transition-all"
                                                                style={{ width: `${(sales / totalSales) * 100}%` }}
                                                            ></div>
                                                        </div>
                                                    </div>
                                                ))
                                        ) : (
                                            <p className="text-gray-500 text-sm">No sales data available yet</p>
                                        )}
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                                    <h3 className="text-lg font-bold text-gray-800 mb-4">Top Performing Products</h3>
                                    <div className="space-y-4">
                                        {topProducts.length > 0 ? (
                                            topProducts.map((product, index) => (
                                                <div key={product.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                                                    <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                                                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-medium text-gray-900 text-sm truncate">{product.name}</p>
                                                        <div className="flex items-center gap-4 mt-1">
                                                            <span className="text-xs text-gray-500">Sold: {product.totalSold}</span>
                                                            <span className="text-xs font-semibold text-green-600">₹{product.revenue}</span>
                                                        </div>
                                                    </div>
                                                    <div className="text-xs font-bold text-terracotta">
                                                        #{index + 1}
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-gray-500 text-sm">No product sales data available yet</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                                <h3 className="text-lg font-bold text-gray-800 mb-4">Demand Insights</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="text-sm font-medium text-gray-700 mb-3">High Demand Categories</h4>
                                        <div className="space-y-2">
                                            {Object.entries(categorySales)
                                                .sort((a, b) => b[1] - a[1])
                                                .slice(0, 3)
                                                .map(([category, sales]) => (
                                                    <div key={category} className="flex items-center justify-between p-2 bg-green-50 rounded">
                                                        <span className="text-sm text-gray-700">{category}</span>
                                                        <span className="text-xs font-semibold text-green-700">High Demand</span>
                                                    </div>
                                                ))}
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-medium text-gray-700 mb-3">Product Performance</h4>
                                        <div className="space-y-2">
                                            {topProducts.slice(0, 3).map((product) => (
                                                <div key={product.id} className="flex items-center justify-between p-2 bg-blue-50 rounded">
                                                    <span className="text-sm text-gray-700 truncate">{product.name}</span>
                                                    <span className="text-xs font-semibold text-blue-700">{product.totalSold} sold</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
