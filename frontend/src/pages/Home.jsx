import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

import homeHeroImg from '../assets/home-hero.png';

const Home = () => {
    return (
        <div className="bg-medical min-h-screen">
            <SEO title="Home" description="MediCare Plus - Your trusted partner in healthcare. Expert doctors, advanced technology, and compassionate care." />
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-blue-50 to-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
                                Your Health, Our <span className="text-primary">Priority</span>
                            </h1>
                            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                Experience world-class healthcare with a personal touch. MediCare Plus provides advanced medical services, expert consultations, and dedicated support for you and your family.
                            </p>
                            <div className="flex space-x-4">
                                <Link to="/enquiry" className="bg-primary text-white px-8 py-3 rounded-lg font-medium shadow-lg hover:bg-blue-600 transition-colors">
                                    Book Appointment
                                </Link>
                                <Link to="/services" className="bg-white text-primary border border-primary px-8 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                                    Our Services
                                </Link>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            {/* Hero Image */}
                            <div className="rounded-2xl overflow-hidden shadow-2xl relative">
                                <div className="absolute inset-0 bg-blue-500 opacity-10 mix-blend-multiply"></div>
                                <img
                                    src={homeHeroImg}
                                    alt="Medical Team"
                                    className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            {/* Floating elements */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4 }}
                                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border-l-4 border-secondary hidden md:block"
                            >
                                <div className="text-sm font-bold text-gray-900">24/7 Support</div>
                                <div className="text-xs text-gray-500">Always here for you</div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Services Highlight */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Comprehensive Care</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">We offer a wide range of medical services designed to meet your specific needs throughout every stage of life.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {['Primary Care', 'Specialized Testing', 'Preventive Medicine'].map((service, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -5 }}
                                className="p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all bg-gray-50"
                            >
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-primary mb-6 text-xl">
                                    ★
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{service}</h3>
                                <p className="text-gray-600">High-quality care delivered by experienced professionals using the latest technology.</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Highlights */}
            <section className="py-20 bg-blue-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose MediCare Plus?</h2>
                            <ul className="space-y-4">
                                {['Expert Doctors & Specialists', 'Advanced Digital Health Tools', 'Patient-Centered Approach', 'Affordable & Transparent Billing'].map((item, idx) => (
                                    <li key={idx} className="flex items-center space-x-3">
                                        <span className="text-secondary text-xl">✓</span>
                                        <span className="text-gray-700 font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-lg">
                            <div className="text-center">
                                <div className="text-4xl font-bold text-primary mb-2">15+</div>
                                <div className="text-gray-500 mb-6">Years of Excellence</div>
                                <div className="text-4xl font-bold text-primary mb-2">50k+</div>
                                <div className="text-gray-500">Happy Patients</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
