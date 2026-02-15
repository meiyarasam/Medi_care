import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

const Contact = () => {
    return (
        <div className="bg-medical min-h-screen py-16 px-4 sm:px-6 lg:px-8">
            <SEO title="Contact Us" description="Get in touch with MediCare Plus. Address, phone, email and emergency contact information." />

            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
                        Get in <span className="text-primary">Touch</span>
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        We are here to assist you. Visit our clinic, call us, or send an email for any medical enquiries.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contact Info Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-2 bg-white rounded-2xl shadow-xl overflow-hidden border border-blue-50"
                    >
                        <div className="bg-primary p-6 md:p-10 text-white">
                            <h2 className="text-3xl font-bold mb-2">Clinic Information</h2>
                            <p className="text-blue-100">Feel free to reach out to us during working hours.</p>
                        </div>

                        <div className="p-8 md:p-10 space-y-8">
                            <div className="flex items-start">
                                <div className="flex-shrink-0 bg-blue-50 rounded-full p-4 mr-6">
                                    <span className="text-3xl">📍</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Our Location</h3>
                                    <p className="text-gray-600 leading-relaxed text-lg">
                                        MediCare Plus Clinic,<br />
                                        Plot No. 45, Sector 18, Vashi,<br />
                                        Navi Mumbai, Maharashtra 400703,<br />
                                        India
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="flex-shrink-0 bg-green-50 rounded-full p-4 mr-6">
                                    <span className="text-3xl">📞</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Phone Number</h3>
                                    <p className="text-gray-600 text-lg font-medium">+91 98765 43210</p>
                                    <p className="text-gray-600 text-lg font-medium">+91 22 1234 5678</p>
                                    <p className="text-sm text-gray-500 mt-1">Mon-Sat: 9:00 AM - 9:00 PM</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="flex-shrink-0 bg-purple-50 rounded-full p-4 mr-6">
                                    <span className="text-3xl">✉️</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Email Address</h3>
                                    <p className="text-gray-600 text-lg hover:text-primary transition-colors cursor-pointer">
                                        info@medicareplus.in
                                    </p>
                                    <p className="text-gray-600 text-lg hover:text-primary transition-colors cursor-pointer">
                                        support@medicareplus.in
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Emergency & Map Column */}
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-gradient-to-br from-red-50 to-white p-8 rounded-2xl shadow-xl border border-red-100 relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-red-100 rounded-full -mr-16 -mt-16 opacity-50 group-hover:scale-110 transition-transform duration-500"></div>

                            <h2 className="text-2xl font-bold text-red-700 mb-4 relative z-10">Emergency Support</h2>
                            <p className="text-red-900/70 mb-8 relative z-10 font-medium">
                                For immediate medical assistance or ambulance services, please call our 24/7 designated emergency numbers.
                            </p>

                            <div className="space-y-4 relative z-10">
                                <div className="flex items-center bg-white p-4 rounded-xl shadow-sm border border-red-100">
                                    <span className="text-3xl mr-4">🚑</span>
                                    <div>
                                        <div className="text-xs text-red-500 font-bold uppercase tracking-wider">Ambulance</div>
                                        <div className="text-3xl font-extrabold text-gray-900">102</div>
                                    </div>
                                </div>
                                <div className="flex items-center bg-white p-4 rounded-xl shadow-sm border border-red-100">
                                    <span className="text-3xl mr-4">🆘</span>
                                    <div>
                                        <div className="text-xs text-red-500 font-bold uppercase tracking-wider">Emergency (India)</div>
                                        <div className="text-3xl font-extrabold text-gray-900">112</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Map */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="h-64 rounded-2xl shadow-lg border-4 border-white overflow-hidden relative"
                        >
                            <iframe
                                title="Clinic Location"
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                style={{ border: 0 }}
                                src="https://maps.google.com/maps?q=Plot+No.+45,+Sector+18,+Vashi,+Navi+Mumbai&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                allowFullScreen
                            ></iframe>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
