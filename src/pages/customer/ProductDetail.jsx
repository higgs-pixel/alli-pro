import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../../components/layout/Header';
import { products } from '../../utils/mockData';
import { useCart } from '../../context/CartContext';
import { ShoppingCart, Star, ShieldCheck, Truck, ArrowLeft } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const { addToast } = useToast();

    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return <div className="mt-20 text-center">Product not found</div>;
    }

    const handleAddToCart = () => {
        addToCart(product);
        addToast(`Added ${product.name} to cart!`, 'success');
    };

    return (
        <div className="min-h-screen bg-soft-cream flex flex-col">
            <Header />
            <div className="max-w-screen-xl mx-auto px-4 py-8 mt-16 w-full">
                <Link to="/products" className="inline-flex items-center text-gray-600 hover:text-terracotta mb-6">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
                </Link>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="md:flex">
                        {/* Image Section */}
                        <div className="md:w-1/2">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-96 md:h-full object-cover"
                            />
                        </div>

                        {/* Product Info */}
                        <div className="md:w-1/2 p-8">
                            <div className="mb-4">
                                <span className="text-terracotta font-semibold uppercase tracking-wider text-sm">{product.category}</span>
                                <h1 className="text-3xl font-bold text-gray-900 mt-2">{product.name}</h1>

                                <div className="flex items-center mt-2">
                                    <div className="flex text-yellow-500">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={16} fill="currentColor" />
                                        ))}
                                    </div>
                                    <span className="text-gray-500 text-sm ml-2">(24 reviews)</span>
                                </div>
                            </div>

                            <p className="text-gray-600 mb-6 leading-relaxed">
                                {product.description}
                            </p>

                            <div className="flex items-center gap-4 mb-8 p-4 bg-gray-50 rounded-lg">
                                <span className="text-3xl font-bold text-deep-green">₹{product.price}</span>
                                {product.stock < 5 && (
                                    <span className="text-red-500 text-sm font-medium">Only {product.stock} left in stock!</span>
                                )}
                            </div>

                            <div className="space-y-4 mb-8">
                                <button
                                    onClick={handleAddToCart}
                                    className="w-full bg-terracotta text-white py-4 rounded-lg hover:bg-orange-600 transition font-bold text-lg flex items-center justify-center gap-2"
                                >
                                    <ShoppingCart /> Add to Cart
                                </button>
                            </div>

                            <div className="border-t pt-6 space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-900">Sold by {product.seller}</p>
                                        <p className="text-xs text-gray-500">Verified Rural Entrepreneur</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                                    <div className="flex items-center gap-2">
                                        <ShieldCheck size={18} className="text-green-600" />
                                        <span>Quality Assured</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Truck size={18} className="text-blue-600" />
                                        <span>Nationwide Delivery</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
