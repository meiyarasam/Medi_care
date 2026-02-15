import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import digitalHealthImg from '../assets/digital-health.png';
import emrSystemImg from '../assets/emr-system.png';

const Technology = () => {
    return (
        <div className="bg-gray-50 min-h-screen">
            <SEO title="Technology" description="Explore our digital health tools, electronic medical systems, and smart healthcare solutions." />

            {/* Header Section */}
            <div className="bg-white py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4"
                    >
                        Innovation in <span className="text-primary">Healthcare</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-600 max-w-3xl mx-auto"
                    >
                        MediCare Plus leverages cutting-edge technology to deliver precise, efficient, and accessible medical care for everyone.
                    </motion.p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">

                {/* Section 1: Digital Health Tools */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="order-2 lg:order-1"
                    >
                        <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                            <span className="bg-blue-100 text-primary p-3 rounded-xl mr-4 text-2xl">📱</span>
                            Digital Health Ecosystem
                        </h2>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            Our integrated digital platform connects you directly to your health data. From real-time monitoring to instant specialist consultations, healthcare is now in your pocket.
                        </p>

                        <div className="space-y-4">
                            {[
                                { title: 'Telemedicine App', desc: 'Consult with doctors from home via HD video.', icon: '🩺' },
                                { title: 'Wearable Integration', desc: 'Sync fitness trackers for real-time vitals monitoring.', icon: '⌚' },
                                { title: 'Remote Patient Monitoring', desc: 'Continuous health tracking for chronic conditions.', icon: '📊' }
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ scale: 1.02 }}
                                    className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-start"
                                >
                                    <span className="text-2xl mr-4">{item.icon}</span>
                                    <div>
                                        <h3 className="font-bold text-gray-900">{item.title}</h3>
                                        <p className="text-sm text-gray-500">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="order-1 lg:order-2 relative"
                    >
                        <div className="absolute inset-0 bg-blue-200 rounded-3xl transform rotate-3 scale-105 opacity-20 blur-lg"></div>
                        <img
                            src={digitalHealthImg}
                            alt="Digital Health Interface"
                            className="relative rounded-3xl shadow-2xl w-full object-cover transform transition-transform hover:-translate-y-2 duration-500"
                        />
                    </motion.div>
                </div>

                {/* Section 2: Electronic Medical Systems */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-green-200 rounded-3xl transform -rotate-3 scale-105 opacity-20 blur-lg"></div>
                        <img
                            src={emrSystemImg}
                            alt="Electronic Medical Records System"
                            className="relative rounded-3xl shadow-2xl w-full object-cover transform transition-transform hover:-translate-y-2 duration-500"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                            <span className="bg-green-100 text-green-600 p-3 rounded-xl mr-4 text-2xl">🔒</span>
                            Secure Medical Records
                        </h2>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            Your privacy is paramount. Our state-of-the-art EMR system ensures your medical history is encrypted, secure, yet instantly accessible to your authorized care team.
                        </p>

                        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Security Features</h3>
                            <ul className="space-y-4">
                                {[
                                    'End-to-End Data Encryption (AES-256)',
                                    'Multi-Factor Authentication for Access',
                                    'Patient Portal for seamless record viewing',
                                    'HIPAA Compliant Cloud Storage'
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-center text-gray-700">
                                        <div className="bg-green-100 rounded-full p-1 mr-3 text-green-600">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Technology;
