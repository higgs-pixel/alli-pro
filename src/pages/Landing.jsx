import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { ShoppingBag, TrendingUp, Users } from 'lucide-react';

const Landing = () => {
    return (
        <div className="bg-soft-cream min-h-screen flex flex-col">
            <Header />

            <main className="flex-grow mt-16">
                {/* Hero Section */}
                <section className="bg-cream py-20">
                    <div className="max-w-screen-xl mx-auto px-4 text-center">
                        <h1 className="text-4xl md:text-6xl font-bold text-deep-green mb-6">
                            Empowering Rural Women Entrepreneurs
                        </h1>
                        <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
                            Connect directly with skilled artisans and creators from rural India.
                            Discover unique, handmade products with a story.
                        </p>
                        <div className="flex justify-center gap-4">
                            <a href="/customer/register" className="bg-terracotta text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition">
                                Start Shopping
                            </a>
                            <a href="/seller/register" className="bg-white text-terracotta border-2 border-terracotta px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition">
                                Become a Seller
                            </a>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="how-it-works" className="py-16 bg-white">
                    <div className="max-w-screen-xl mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-deep-green mb-12">How It Works</h2>
                        <div className="grid md:grid-cols-3 gap-8 text-center">
                            <div className="p-6">
                                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <ShoppingBag className="text-terracotta w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">Browse Unique Products</h3>
                                <p className="text-gray-600">Explore a wide range of handmade goods directly from the makers.</p>
                            </div>
                            <div className="p-6">
                                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Users className="text-olive-green w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">Support Rural Women</h3>
                                <p className="text-gray-600">Your purchase directly empowers rural women entrepreneurs.</p>
                            </div>
                            <div className="p-6">
                                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <TrendingUp className="text-blue-600 w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">AI-Powered Growth</h3>
                                <p className="text-gray-600">Sellers use AI tools to grow their business and reach more customers.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Landing;
