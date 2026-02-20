import React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, Package, ShoppingBag, User, LogOut, Bot } from 'lucide-react';

const SellerLayout = () => {
    const location = useLocation();

    const menuItems = [
        { path: '/seller/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { path: '/seller/products/add', icon: <PlusCircle size={20} />, label: 'Add Product' },
        { path: '/seller/products', icon: <Package size={20} />, label: 'My Products' },
        { path: '/seller/orders', icon: <ShoppingBag size={20} />, label: 'Orders' },
        { path: '/seller/assistant', icon: <Bot size={20} />, label: 'AI Assistant' },
        { path: '/seller/profile', icon: <User size={20} />, label: 'Profile' },
    ];

    return (
        <div className="flex min-h-screen bg-soft-cream">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-md flex-shrink-0 hidden md:flex flex-col">
                <div className="p-6 border-b">
                    <h1 className="text-2xl font-bold text-terracotta">Seller Hub</h1>
                </div>
                <nav className="flex-grow p-4 space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === item.path
                                ? 'bg-orange-50 text-terracotta font-medium'
                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                }`}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>
                <div className="p-4 border-t">
                    <Link to="/" className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <LogOut size={20} />
                        <span>Logout</span>
                    </Link>
                </div>
            </aside>

            {/* Mobile Header (visible only on small screens) */}
            {/* For MVP, relying on desktop sidebar mainly, but adding a wrapper for main content */}

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-4 md:p-8">
                <Outlet />
            </main>
        </div>
    );
};

export default SellerLayout;
