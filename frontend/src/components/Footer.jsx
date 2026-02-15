import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200 pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link to="/" className="text-2xl font-bold text-primary flex items-center mb-4">
                            <span className="text-3xl mr-2">✚</span> MediCare Plus
                        </Link>
                        <p className="text-gray-500 max-w-sm mb-6">
                            Providing world-class healthcare services with a focus on patient care,
                            prevention, and advanced technology. Your health is our priority.
                        </p>
                        <div className="flex space-x-4">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-primary cursor-pointer hover:bg-primary hover:text-white transition-colors">
                                <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-4 h-4" viewBox="0 0 24 24">
                                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                                </svg>
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-primary cursor-pointer hover:bg-primary hover:text-white transition-colors">
                                <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-4 h-4" viewBox="0 0 24 24">
                                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
                                </svg>
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-primary cursor-pointer hover:bg-primary hover:text-white transition-colors">
                                <svg fill="currentColor" stroke="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0" className="w-4 h-4" viewBox="0 0 24 24">
                                    <path stroke="none" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
                                    <circle cx="4" cy="4" r="2" stroke="none"></circle>
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="text-gray-500 hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="text-gray-500 hover:text-primary transition-colors">Our Services</Link></li>
                            <li><Link to="/technology" className="text-gray-500 hover:text-primary transition-colors">Technology</Link></li>
                            <li><Link to="/contact" className="text-gray-500 hover:text-primary transition-colors">Contact Support</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Legal</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Terms of Service</a></li>
                            <li><Link to="/login" className="text-gray-500 hover:text-primary transition-colors">Staff Portal</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-gray-200 pt-8 text-center">
                    <p className="text-gray-400 text-sm">
                        &copy; {new Date().getFullYear()} MediCare Plus. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
