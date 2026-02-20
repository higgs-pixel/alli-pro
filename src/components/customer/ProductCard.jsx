import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { addToast } = useToast();

    const handleAddToCart = () => {
        addToCart(product);
        addToast(`Added ${product.name} to cart!`, 'success');
    };

    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col h-full">
            <Link to={`/products/${product.id}`} className="block h-48 overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
            </Link>
            <div className="p-4 flex flex-col flex-grow">
                <div className="mb-2">
                    <span className="text-xs text-terracotta font-semibold uppercase tracking-wider">{product.category}</span>
                    <Link to={`/products/${product.id}`}>
                        <h3 className="text-lg font-bold text-gray-800 hover:text-terracotta transition leading-tight mt-1">{product.name}</h3>
                    </Link>
                </div>
                <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-grow">{product.description}</p>

                <div className="flex items-center gap-2 mb-4">
                    <div className="w-6 h-6 rounded-full bg-gray-200 overflow-hidden">
                        {/* Placeholder avatar */}
                        <div className="w-full h-full bg-orange-200"></div>
                    </div>
                    <span className="text-xs text-gray-500">By {product.seller}</span>
                </div>

                <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-bold text-deep-green">₹{product.price}</span>
                    <button
                        onClick={handleAddToCart}
                        className="flex items-center gap-2 bg-terracotta text-white px-3 py-2 rounded-lg hover:bg-orange-600 transition"
                    >
                        <ShoppingCart size={18} />
                        <span>Add</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
