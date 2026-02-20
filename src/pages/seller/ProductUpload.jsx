import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Camera, DollarSign, Tag, Sparkles, Loader2, CheckCircle } from 'lucide-react';
import { analyzeImage, generateCaption, suggestPrice, predictDemand } from '../../services/ai';

const ProductUpload = () => {
    const navigate = useNavigate();
    const [product, setProduct] = useState({
        name: '',
        description: '',
        category: '',
        price: '',
        stock: '',
        images: []
    });

    const [aiState, setAiState] = useState({
        isAnalyzing: false,
        analysisComplete: false,
        priceSuggestion: null,
        demandPrediction: null
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = async (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const imageUrl = URL.createObjectURL(file);
            setProduct(prev => ({
                ...prev,
                images: [...prev.images, imageUrl]
            }));

            // Trigger AI Analysis
            await runAiAnalysis(file);
        }
    };

    const runAiAnalysis = async (file) => {
        setAiState(prev => ({ ...prev, isAnalyzing: true, analysisComplete: false }));

        try {
            // 1. Image Recognition
            const analysis = await analyzeImage(file);

            // 2. Generate Caption
            const caption = await generateCaption(analysis.category, analysis.tags);

            // 3. Price Suggestion
            const pricing = await suggestPrice(analysis.category);

            // 4. Demand Prediction
            const demand = await predictDemand(analysis.category);

            // Update State with AI Suggestions
            setProduct(prev => ({
                ...prev,
                category: analysis.category,
                description: caption,
                // We optionally set price or just show suggestion
                // price: pricing.suggested 
            }));

            setAiState({
                isAnalyzing: false,
                analysisComplete: true,
                priceSuggestion: pricing,
                demandPrediction: demand
            });

        } catch (error) {
            console.error("AI Analysis failed", error);
            setAiState(prev => ({ ...prev, isAnalyzing: false }));
        }
    };

    const applyPrice = (price) => {
        setProduct(prev => ({ ...prev, price: price }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Product to upload:", product);
        // Add to Firestore logic here
        alert("Product Uploaded Successfully!");
        navigate('/seller/products');
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Add New Product</h1>

            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Image Upload Section */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">Product Images</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 transition cursor-pointer relative">
                            <input
                                type="file"
                                onChange={handleImageChange}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                accept="image/*"
                            />
                            <div className="flex flex-col items-center">
                                <Upload className="w-12 h-12 text-gray-400 mb-2" />
                                <p className="text-gray-500">Click or drag images here</p>
                                <p className="text-xs text-gray-400 mt-2">Supports JPG, PNG</p>
                            </div>
                        </div>

                        {/* Preview */}
                        <div className="flex gap-2 mt-4 overflow-x-auto">
                            {product.images.map((img, index) => (
                                <div key={index} className="w-20 h-20 rounded-lg overflow-hidden border">
                                    <img src={img} alt="Preview" className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>

                        {/* AI Analysis Status */}
                        <div className="mt-6">
                            {aiState.isAnalyzing && (
                                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 flex items-center gap-3">
                                    <Loader2 className="animate-spin text-blue-600" size={20} />
                                    <span className="text-blue-700 font-medium">AI is analyzing your product...</span>
                                </div>
                            )}

                            {aiState.analysisComplete && (
                                <div className="space-y-4">
                                    <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                                        <h3 className="text-sm font-semibold text-green-800 mb-2 flex items-center gap-2">
                                            <Sparkles size={16} /> AI Analysis Complete
                                        </h3>
                                        <div className="text-xs text-green-700 space-y-1">
                                            <p><span className="font-semibold">Detected:</span> {product.category}</p>
                                            <p><span className="font-semibold">Caption:</span> Generated automatically.</p>
                                        </div>
                                    </div>

                                    {/* Demand Prediction */}
                                    {aiState.demandPrediction && (
                                        <div className={`p-4 rounded-lg border ${aiState.demandPrediction.bg} ${aiState.demandPrediction.color.replace('text', 'border')}`}>
                                            <h3 className={`text-sm font-semibold mb-1 ${aiState.demandPrediction.color}`}>
                                                Market Demand: {aiState.demandPrediction.level} ({aiState.demandPrediction.score}%)
                                            </h3>
                                            <p className="text-xs opacity-90">{aiState.demandPrediction.message}</p>
                                        </div>
                                    )}

                                    {/* Pricing Engine */}
                                    {aiState.priceSuggestion && (
                                        <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                                            <h3 className="text-sm font-semibold text-orange-800 mb-2 flex items-center gap-2">
                                                <DollarSign size={16} /> Pricing Suggestion
                                            </h3>
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-gray-600">Range: ₹{aiState.priceSuggestion.min} - ₹{aiState.priceSuggestion.max}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => applyPrice(aiState.priceSuggestion.suggested)}
                                                    className="bg-orange-200 text-orange-800 px-3 py-1 rounded hover:bg-orange-300 transition text-xs font-medium"
                                                >
                                                    Apply ₹{aiState.priceSuggestion.suggested}
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Product Details Form */}
                    <div className="space-y-6">
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Product Name</label>
                            <input
                                type="text"
                                name="name"
                                value={product.name}
                                onChange={handleChange}
                                placeholder="e.g., Handwoven Cotton Saree"
                                className="w-full px-4 py-2 border rounded-lg focus:ring-terracotta focus:border-terracotta"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Category</label>
                            <select
                                name="category"
                                value={product.category}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-terracotta focus:border-terracotta"
                                required
                            >
                                <option value="">Select Category</option>
                                <option value="Clothing">Clothing</option>
                                <option value="Home Decor">Home Decor</option>
                                <option value="Food">Food</option>
                                <option value="Accessories">Accessories</option>
                                <option value="Art">Art</option>
                            </select>
                            {aiState.analysisComplete && (
                                <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                                    <CheckCircle size={12} /> Auto-detected by AI
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Description</label>
                            <textarea
                                name="description"
                                value={product.description}
                                onChange={handleChange}
                                rows="6"
                                placeholder="Describe your product..."
                                className="w-full px-4 py-2 border rounded-lg focus:ring-terracotta focus:border-terracotta"
                                required
                            />
                            {aiState.analysisComplete && (
                                <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                                    <Sparkles size={12} /> Enhanced by AI
                                </p>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Price (₹)</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <DollarSign className="h-4 w-4 text-gray-400" />
                                    </div>
                                    <input
                                        type="number"
                                        name="price"
                                        value={product.price}
                                        onChange={handleChange}
                                        className="w-full pl-10 px-4 py-2 border rounded-lg focus:ring-terracotta focus:border-terracotta"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Stock</label>
                                <input
                                    type="number"
                                    name="stock"
                                    value={product.stock}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-terracotta focus:border-terracotta"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-terracotta text-white py-3 rounded-lg hover:bg-orange-600 transition font-semibold"
                        >
                            Publish Product
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default ProductUpload;
