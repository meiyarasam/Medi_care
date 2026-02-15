import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import SEO from '../components/SEO';

const Enquiry = () => {
    const { search } = useLocation();
    const queryParams = new URLSearchParams(search);
    const preSelectedService = queryParams.get('service');

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: preSelectedService || 'General Consultation',
        message: ''
    });

    useEffect(() => {
        if (preSelectedService) {
            setFormData(prev => ({ ...prev, service: preSelectedService }));
        }
    }, [preSelectedService]);
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        try {
            const response = await axios.post('http://localhost:5000/api/enquiry', formData);
            if (response.status === 201) {
                setStatus('success');
                setFormData({ name: '', email: '', phone: '', service: 'General Consultation', message: '' });
            }
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
            <SEO title="Book Appointment" description="Schedule an appointment with MediCare Plus. Simple online booking for consultations and services." />
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg"
            >
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Book Appointment</h2>
                    <p className="text-gray-600 mt-2">Fill out the form below to request a callback.</p>
                </div>

                {status === 'success' ? (
                    <div className="bg-green-50 text-green-800 p-4 rounded-lg text-center">
                        <h3 className="font-bold text-lg mb-2">Thank you!</h3>
                        <p>Your enquiry has been received. We will contact you shortly.</p>
                        <button
                            onClick={() => setStatus('')}
                            className="mt-4 text-primary font-medium hover:underline"
                        >
                            Send another enquiry
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                            />
                        </div>
                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                required
                                value={formData.phone}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                            />
                        </div>
                        <div>
                            <label htmlFor="service" className="block text-sm font-medium text-gray-700">Service Required</label>
                            <select
                                id="service"
                                name="service"
                                required
                                value={formData.service}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary bg-white"
                            >
                                <option>General Consultation</option>
                                <option>Preventive Healthcare</option>
                                <option>Diagnostics Support</option>
                                <option>Patient Assistance</option>
                                <option>Pediatric Care</option>
                                <option>Chronic Care</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message (Optional)</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="3"
                                value={formData.message}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                            ></textarea>
                        </div>

                        {status === 'error' && (
                            <p className="text-red-500 text-sm">Something went wrong. Please try again.</p>
                        )}

                        <button
                            type="submit"
                            disabled={status === 'submitting'}
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 transition-colors"
                        >
                            {status === 'submitting' ? 'Submitting...' : 'Submit Enquiry'}
                        </button>
                    </form>
                )}
            </motion.div>
        </div>
    );
};

export default Enquiry;
