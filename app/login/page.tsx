'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export default function LoginPage() {
    const router = useRouter();
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');
    const [saveUserId, setSaveUserId] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        router.push('/');
    };

    return (
        <div className="min-h-screen bg-white" style={{ fontFamily: "'Connections', 'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
            {/* Top Gray Navigation Bar */}
            <div className="bg-[#444444] text-white text-xs py-2 px-6 flex justify-between items-center">
                <div className="flex items-center gap-8">
                    <span className="font-semibold text-white border-b-2 border-white pb-0.5 cursor-pointer">Personal</span>
                    <span className="text-gray-300 hover:text-white cursor-pointer">Wealth Management</span>
                    <span className="text-gray-300 hover:text-white cursor-pointer">Business</span>
                    <span className="text-gray-300 hover:text-white cursor-pointer">Corporations & Institutions</span>
                </div>
                <div className="flex items-center gap-6 text-gray-300">
                    <span className="hover:text-white cursor-pointer">Security</span>
                    <span className="hover:text-white cursor-pointer">About Us</span>
                    <span className="hover:text-white cursor-pointer">En español</span>
                    <span className="hover:text-white cursor-pointer">Contact Us</span>
                    <span className="hover:text-white cursor-pointer">Help</span>
                </div>
            </div>

            {/* FDIC Bar */}
            <div className="bg-white border-b text-[11px] py-1.5 px-6 flex justify-center items-center gap-2 text-gray-600">
                <span>Bank of America deposit products:</span>
                <span className="font-bold text-[#004685] border border-[#004685] px-1 py-0.5 text-[9px] leading-none">FDIC</span>
                <span className="text-gray-500">FDIC Insured - Backed by the full faith and credit of the U.S. Government</span>
            </div>

            {/* Main Header with Logo and Search */}
            <div className="bg-white border-b px-6 py-4 flex justify-between items-center">
                <div className="flex items-center">
                    <img src="/logo.png" alt="Bank of America" className="h-[28px] w-auto block" />
                </div>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search"
                        className="pl-3 pr-10 py-2 border border-gray-300 rounded text-sm w-44 focus:outline-none focus:border-[#004685]"
                    />
                    <Search className="absolute right-3 top-2.5 h-4 w-4 text-gray-400" />
                </div>
            </div>

            {/* Product Navigation */}
            <div className="bg-white border-b px-6">
                <nav className="flex gap-1 text-[13px] py-1">
                    <span className="px-3 py-2 text-gray-700 hover:text-[#004685] cursor-pointer">Checking <span className="text-[10px]">∨</span></span>
                    <span className="px-3 py-2 text-gray-700 hover:text-[#004685] cursor-pointer">Savings & CDs <span className="text-[10px]">∨</span></span>
                    <span className="px-3 py-2 text-gray-700 hover:text-[#004685] cursor-pointer">Credit Cards <span className="text-[10px]">∨</span></span>
                    <span className="px-3 py-2 text-gray-700 hover:text-[#004685] cursor-pointer">Home Loans <span className="text-[10px]">∨</span></span>
                    <span className="px-3 py-2 text-gray-700 hover:text-[#004685] cursor-pointer">Auto Loans <span className="text-[10px]">∨</span></span>
                    <span className="px-3 py-2 text-gray-700 hover:text-[#004685] cursor-pointer">Merrill Investing <span className="text-[10px]">∨</span></span>
                    <span className="px-3 py-2 text-gray-700 hover:text-[#004685] cursor-pointer">Better Money Habits® <span className="text-[10px]">∨</span></span>
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex max-w-7xl mx-auto py-6 px-6 gap-6">
                {/* Login Form with RED LEFT BORDER */}
                <div className="w-[200px] flex-shrink-0">
                    <div className="bg-[#E8E8E8] border-l-[6px] border-l-[#E31837] p-5">
                        <form onSubmit={handleLogin} className="space-y-3">
                            <div>
                                <label className="text-[12px] text-gray-700 font-medium block mb-1">User ID</label>
                                <input
                                    type="text"
                                    value={userId}
                                    onChange={(e) => setUserId(e.target.value)}
                                    className="w-full px-2 py-1.5 border border-gray-400 rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-[#004685]"
                                />
                            </div>
                            <div>
                                <label className="text-[12px] text-gray-700 font-medium block mb-1">Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-2 py-1.5 border border-gray-400 rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-[#004685]"
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="saveUserId"
                                    checked={saveUserId}
                                    onChange={(e) => setSaveUserId(e.target.checked)}
                                    className="w-3.5 h-3.5"
                                />
                                <label htmlFor="saveUserId" className="text-[11px] text-gray-700">Save user ID</label>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-[#004685] text-white py-2.5 rounded font-semibold text-sm hover:bg-[#003366] transition"
                            >
                                Log in
                            </button>
                        </form>
                        <div className="mt-3 text-center space-y-1">
                            <Link href="#" className="text-[11px] text-[#004685] hover:underline block">Forgot user ID/password</Link>
                            <div className="flex justify-center gap-1.5 text-[11px]">
                                <Link href="#" className="text-[#004685] hover:underline">Security & Help</Link>
                                <span className="text-gray-400">|</span>
                                <Link href="#" className="text-[#004685] hover:underline">Enroll</Link>
                            </div>
                        </div>
                    </div>
                    {/* Open an account */}
                    <div className="mt-4 flex items-center gap-2 text-gray-600 text-[13px] cursor-pointer hover:text-[#004685]">
                        <span className="text-xl text-gray-400">⊕</span>
                        <span>Open an account</span>
                    </div>
                </div>

                {/* Hero Content - Merrill Section */}
                <div className="flex-1 flex gap-6">
                    <div className="flex-1 bg-white">
                        <div className="flex items-start gap-6">
                            <div className="flex-shrink-0 pt-2">
                                <div className="text-[#012169] text-3xl italic" style={{ fontFamily: "Georgia, serif" }}>Merrill</div>
                                <div className="text-[9px] text-gray-500 tracking-wide">A BANK OF AMERICA COMPANY</div>
                            </div>
                            <div className="flex-1">
                                <h1 className="text-[28px] font-light text-gray-800 leading-tight mb-4" style={{ fontFamily: "'Connections Light', 'Helvetica Neue Light', sans-serif" }}>
                                    New year. New goals.<br />
                                    New opportunity to invest<br />
                                    with Merrill.
                                </h1>
                                <p className="text-[13px] text-gray-600 mb-5 leading-relaxed">
                                    Get focused on your financial future with a personalized<br />
                                    investment approach from Merrill.
                                </p>
                                <button className="bg-[#1AAD5C] text-white px-5 py-2.5 rounded text-[13px] hover:bg-green-600 transition font-medium">
                                    Learn more
                                </button>
                            </div>
                        </div>

                        {/* Bottom Promo Cards */}
                        <div className="mt-8 grid grid-cols-2 gap-4 border-t pt-6">
                            <div className="border-l-4 border-l-[#E31837] pl-4">
                                <h3 className="font-bold text-gray-800 text-[14px] mb-2">Find a credit card quickly</h3>
                                <p className="text-[12px] text-gray-600 mb-2 leading-relaxed">
                                    Choose the right card for you. You can check for<br />
                                    personalized offers in 30 seconds.
                                </p>
                                <Link href="#" className="text-[#004685] text-[12px] hover:underline">Get started</Link>
                            </div>
                            <div className="pl-4">
                                <h3 className="font-bold text-gray-800 text-[14px] mb-2">Glide through Winter Wonderland</h3>
                                <p className="text-[12px] text-gray-600 mb-2 leading-relaxed">
                                    Lace up! Bank of America cardholders save<br />
                                    10% on eligible skate rentals.
                                </p>
                                <Link href="#" className="text-[#004685] text-[12px] hover:underline">Learn more</Link>
                            </div>
                        </div>
                    </div>

                    {/* Right Sidebar - $600 Ad */}
                    <div className="w-[180px] flex-shrink-0">
                        <div className="bg-[#004685] text-white p-4 text-center rounded">
                            <div className="text-[11px] mb-1 font-medium">GET UP TO</div>
                            <div className="text-[48px] font-bold leading-none" style={{ color: '#7FD7A6' }}>$600</div>
                            <div className="text-[11px] mt-2 leading-snug">when you invest in<br />a new Merrill account</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
