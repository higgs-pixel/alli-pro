import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, Eye } from 'lucide-react';
import { products } from '../../utils/mockData'; // Reusing mock data for now

const ProductList = () => {
    // Filter products for a "mock" seller (e.g., seller1)
    // In real app, this would be queried by current user ID
    // For demo, just showing all or slicing
    const myProducts = products.slice(0, 3);

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">My Products</h1>
                <Link
                    to="/seller/products/add"
                    className="flex items-center gap-2 bg-terracotta text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
                >
                    <Plus size={20} />
                    <span>Add New</span>
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-700 uppercase">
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
                                <tr key={product.id} className="border-b hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-12 h-12 rounded object-cover"
                                            />
                                            <span className="font-medium text-gray-900">{product.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">{product.category}</td>
                                    <td className="px-6 py-4">₹{product.price}</td>
                                    <td className="px-6 py-4">{product.stock}</td>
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
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductList;
