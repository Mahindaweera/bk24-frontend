import React, { useState } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // For now, just show a success message
    // In production, you'd send this to your backend
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('pageHeader')}</h1>
          <p className="text-lg text-gray-600">{t('pageSubtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Contact Information */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('contactInformation')}</h2>
            
            {/* Phone */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-2">📞 {t('phoneLabel')}</h3>
              <a 
                href="tel:+94768880063" 
                className="text-khmerOrange hover:underline text-lg font-medium"
              >
                +94 768880063
              </a>
              <p className="text-gray-500 text-sm mt-1">{t('availableHours')}</p>
            </div>

            {/* WhatsApp */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-2">💬 {t('whatsappLabel')}</h3>
              <a 
                href="https://wa.me/94768880063" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-khmerOrange hover:underline text-lg font-medium"
              >
                {t('whatsappChat')}
              </a>
              <p className="text-gray-500 text-sm mt-1">{t('whatsappQuickResponse')}</p>
            </div>

            {/* Email */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-2">✉️ {t('emailLabel')}</h3>
              <a 
                href="mailto:support@bk24.com" 
                className="text-khmerOrange hover:underline text-lg font-medium"
              >
                support@bk24.com
              </a>
              <p className="text-gray-500 text-sm mt-1">{t('emailResponse')}</p>
            </div>

            {/* Business Hours */}
            <div className="bg-orange-50 border border-khmerOrange rounded-lg p-4 mt-8">
              <h3 className="font-semibold text-gray-800 mb-2">🕐 {t('businessHours')}</h3>
              <p className="text-gray-700 text-sm whitespace-pre-line">
                {t('businessHoursDetails')}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('sendMessage')}</h2>
            
            {submitted ? (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                <p className="font-semibold">{t('successTitle')}</p>
                <p>{t('successMessage')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Name */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">{t('fullName')}</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder={t('namePlaceholder')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-khmerOrange"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">{t('email')}</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder={t('emailPlaceholder')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-khmerOrange"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">{t('phoneNumber')}</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t('phonePlaceholder')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-khmerOrange"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">{t('message')}</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder={t('messagePlaceholder')}
                    rows="5"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-khmerOrange resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-khmerOrange text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition duration-200"
                >
                  {t('sendMessage')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
