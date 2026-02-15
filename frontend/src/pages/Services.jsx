import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

import { Link } from 'react-router-dom';

const Services = () => {
    const services = [
        {
            title: 'General Consultation',
            description: 'Expert primary care for all your routine health needs and check-ups.',
            icon: '🩺'
        },
        {
            title: 'Preventive Healthcare',
            description: 'Screenings and immunizations to keep you healthy and catch issues early.',
            icon: '🛡️'
        },
        {
            title: 'Diagnostics Support',
            description: 'Advanced laboratory and imaging services for accurate diagnosis.',
            icon: '🔬'
        },
        {
            title: 'Patient Assistance',
            description: 'Dedicated support staff to help with appointments and insurance.',
            icon: '🤝'
        },
        {
            title: 'Pediatric Care',
            description: 'Specialized healthcare services for infants, children, and adolescents.',
            icon: '👶'
        },
        {
            title: 'Chronic Care',
            description: 'Long-term management plans for conditions like diabetes and hypertension.',
            icon: '💊'
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen py-16">
            <SEO title="Our Services" description="Comprehensive medical services including general consultation, preventive care, diagnostics, and more." />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Medical Services</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Broad spectrum of medical services delivered by specialized professionals.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100"
                        >
                            <div className="text-4xl mb-6">{service.icon}</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                            <p className="text-gray-600 mb-4">{service.description}</p>
                            <Link
                                to={`/enquiry?service=${encodeURIComponent(service.title)}`}
                                className="text-primary font-medium hover:text-blue-700 inline-block"
                            >
                                Learn more →
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;
