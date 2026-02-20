import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrderById } from '../../services/orders';
import { Package, Truck, CheckCircle, ArrowLeft, MapPin } from 'lucide-react';
import Header from '../../components/layout/Header';

const OrderTracking = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadOrder();
    }, [id]);

    const loadOrder = async () => {
        const data = await getOrderById(id);
        setOrder(data);
        setLoading(false);
    };

    if (loading) return <div className="text-center pt-20">Loading order details...</div>;
    if (!order) return <div className="text-center pt-20">Order not found</div>;

    const steps = [
        { status: 'Placed', icon: <Package size={20} />, label: 'Order Placed' },
        { status: 'Processing', icon: <Package size={20} />, label: 'Processing' }, // Using same icon for simplicity or find another
        { status: 'Shipped', icon: <Truck size={20} />, label: 'Shipped' },
        { status: 'Delivered', icon: <CheckCircle size={20} />, label: 'Delivered' }
    ];

    const currentStepIndex = steps.findIndex(step => step.status === order.status);

    return (
        <div className="min-h-screen bg-soft-cream flex flex-col">
            <Header />
            <div className="max-w-screen-lg mx-auto px-4 py-8 mt-16 w-full">
                <Link to="/customer/orders" className="inline-flex items-center text-gray-600 hover:text-terracotta mb-6">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to My Orders
                </Link>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
                    <div className="p-6 border-b bg-gray-50 flex justify-between items-center">
                        <div>
                            <h1 className="text-xl font-bold text-gray-800">Order #{order.id}</h1>
                            <p className="text-sm text-gray-500">Placed on {order.date}</p>
                        </div>
                        <span className="px-3 py-1 bg-terracotta text-white text-sm font-medium rounded-full">
                            Total: ₹{order.total}
                        </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="p-8">
                        <div className="relative">
                            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
                                <div
                                    style={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
                                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-terracotta transition-all duration-500"
                                ></div>
                            </div>
                            <div className="flex justify-between">
                                {steps.map((step, index) => {
                                    const isCompleted = index <= currentStepIndex;
                                    const isCurrent = index === currentStepIndex;

                                    // Find date from timeline if available
                                    const timelineEvent = order.timeline.find(t => t.status === step.status);

                                    return (
                                        <div key={index} className={`flex flex-col items-center ${isCompleted ? 'text-terracotta' : 'text-gray-400'}`}>
                                            <div className={`
                                                flex items-center justify-center w-8 h-8 rounded-full mb-2 
                                                ${isCompleted ? 'bg-terracotta text-white shadow-lg scale-110' : 'bg-gray-200 text-gray-500'}
                                                transition-all duration-300
                                            `}>
                                                {step.icon}
                                            </div>
                                            <span className={`text-xs font-semibold ${isCompleted ? 'text-gray-800' : 'text-gray-400'}`}>{step.label}</span>
                                            {timelineEvent && (
                                                <span className="text-[10px] text-gray-500 mt-1 max-w-[80px] text-center">{timelineEvent.date}</span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Items */}
                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <h2 className="text-lg font-bold text-gray-800 mb-4">Items in your order</h2>
                        <div className="space-y-4">
                            {order.items.map((item, idx) => (
                                <div key={idx} className="flex gap-4 border-b pb-4 last:border-0 last:pb-0">
                                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                                    <div>
                                        <p className="font-medium text-gray-900">{item.name}</p>
                                        <p className="text-sm text-gray-500">Qty: {item.quantity} x ₹{item.price}</p>
                                        <p className="font-semibold text-terracotta">₹{item.quantity * item.price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Shipping Info */}
                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <h2 className="text-lg font-bold text-gray-800 mb-4">Delivery Details</h2>
                        <div className="space-y-4">
                            <div>
                                <h3 className="text-sm font-medium text-gray-500 mb-1">Shipping Address</h3>
                                <div className="flex items-start gap-2 text-gray-800">
                                    <MapPin size={18} className="text-terracotta mt-0.5 flex-shrink-0" />
                                    <p>{order.shippingAddress}</p>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-sm font-medium text-gray-500 mb-1">Customer Details</h3>
                                <p className="text-gray-800">{order.customerName}</p>
                                <p className="text-gray-600 text-sm">customer@example.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderTracking;
