import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from '../../services/firebase';

const Login = () => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState('PHONE'); // PHONE or OTP
    const [confirmationResult, setConfirmationResult] = useState(null);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const setupRecaptcha = () => {
        if (!window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
                'size': 'invisible',
                'callback': (response) => {
                    // reCAPTCHA solved, allow signInWithPhoneNumber.
                }
            });
        }
    };

    const handleSendOtp = async (e) => {
        e.preventDefault();
        setError('');
        setupRecaptcha();
        const appVerifier = window.recaptchaVerifier;

        try {
            // Mocking for now as real SMS requires Firebase setup
            // const result = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
            // setConfirmationResult(result);
            console.log("OTP sent to", phoneNumber);
            setStep('OTP');
        } catch (err) {
            setError(err.message);
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setError('');
        try {
            // await confirmationResult.confirm(otp);
            console.log("OTP verified:", otp);
            navigate('/seller/dashboard'); // Or logic to check if new user
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-screen bg-soft-cream flex flex-col">
            <Header />
            <div className="flex-grow flex items-center justify-center mt-16">
                <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                    <h2 className="text-2xl font-bold text-center text-terracotta mb-6">Seller Login</h2>
                    {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}

                    {step === 'PHONE' ? (
                        <form onSubmit={handleSendOtp} className="space-y-4">
                            <div>
                                <label className="block text-gray-700">Phone Number</label>
                                <input
                                    type="tel"
                                    value={phoneNumber}
                                    placeholder="+91 9876543210"
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta"
                                    required
                                />
                            </div>
                            <div id="recaptcha-container"></div>
                            <button type="submit" className="w-full bg-terracotta text-white py-2 rounded-lg hover:bg-orange-600 transition">
                                Send OTP
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyOtp} className="space-y-4">
                            <div>
                                <label className="block text-gray-700">Enter OTP</label>
                                <input
                                    type="text"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta"
                                    required
                                />
                            </div>
                            <button type="submit" className="w-full bg-terracotta text-white py-2 rounded-lg hover:bg-orange-600 transition">
                                Verify OTP
                            </button>
                            <button type="button" onClick={() => setStep('PHONE')} className="w-full text-terracotta text-sm mt-2 hover:underline">
                                Change Phone Number
                            </button>
                        </form>
                    )}

                    <p className="mt-4 text-center text-gray-600">
                        New Seller? <Link to="/seller/register" className="text-terracotta hover:underline">Register Here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
