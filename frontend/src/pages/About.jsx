import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import AboutImage from '../assets/about_us_main.png';

const About = () => {
    return (
        <div className="bg-white min-h-screen pt-10 pb-20">
            <SEO title="About Us" description="Learn about MediCare Plus, our mission, vision, and the dedicated team of healthcare professionals serving you." />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">About MediCare Plus</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Dedicated to improving the health and well-being of our community through compassionate care and medical excellence.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 items-center">
                    <div className="h-80 rounded-2xl overflow-hidden shadow-lg">
                        <img
                            src={AboutImage}
                            alt="Medical Team"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Our mission is to provide accessible, high-quality healthcare services that meet the diverse needs of our patients. We believe in a holistic approach to health, treating not just symptoms but the whole person.
                        </p>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
                        <p className="text-gray-600 leading-relaxed">
                            To be the leading healthcare provider known for clinical excellence, innovation, and unwavering commitment to patient safety and satisfaction.
                        </p>
                    </div>
                </div>

                <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Our Care Philosophy</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    {[
                        { title: 'Compassion', desc: 'We treat every patient with kindness and empathy.' },
                        { title: 'Excellence', desc: 'Striving for the highest standards in medical care.' },
                        { title: 'Innovation', desc: 'Embracing technology to improve health outcomes.' }
                    ].map((item, idx) => (
                        <div key={idx} className="p-6 bg-blue-50 rounded-xl">
                            <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
                            <p className="text-gray-600">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
