import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X, User } from 'lucide-react';

const Header = () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 h-16">
            <div className="max-w-screen-xl mx-auto px-4 h-full flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 text-terracotta font-bold text-2xl">
                    <span className="w-8 h-8 bg-terracotta text-white rounded-full flex items-center justify-center text-sm">R</span>
                    RuralKart
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link to="/" className="text-gray-600 hover:text-terracotta font-medium">Home</Link>
                    <Link to="/products" className="text-gray-600 hover:text-terracotta font-medium">Shop</Link>
                    <Link to="/customer/orders" className="text-gray-600 hover:text-terracotta font-medium">My Orders</Link>
                    <Link to="/become-seller" className="text-gray-600 hover:text-terracotta font-medium">Become a Seller</Link>
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <Link to="/cart" className="relative p-2 text-gray-600 hover:text-terracotta transition">
                        <ShoppingBag size={24} />
                        {/* Mock Badge */}
                        {/* <span className="absolute top-0 right-0 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">2</span> */}
                    </Link>
                    <Link to="/customer/login" className="hidden md:flex items-center gap-2 bg-terracotta text-white px-4 py-2 rounded-full hover:bg-orange-600 transition font-medium">
                        <User size={18} />
                        <span>Login</span>
                    </Link>
                    {/* Mobile Menu Button - Todo */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-gray-600"
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t p-4 absolute top-16 left-0 right-0 shadow-lg">
                    <ul className="space-y-4">
                        <li><Link to="/" className="block text-gray-600" onClick={() => setIsOpen(false)}>Home</Link></li>
                        <li><Link to="/products" className="block text-gray-600" onClick={() => setIsOpen(false)}>Shop</Link></li>
                        <li><Link to="/customer/orders" className="block text-gray-600" onClick={() => setIsOpen(false)}>My Orders</Link></li>
                        <li><Link to="/become-seller" className="block text-gray-600" onClick={() => setIsOpen(false)}>Become a Seller</Link></li>
                    </ul>
                </div>
            )}
        </header>
    );
};

export default Header;
