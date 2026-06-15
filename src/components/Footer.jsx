import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              BK<span className="text-khmerOrange">24</span>
            </h3>
            <p className="text-gray-400 text-sm">{t('brandTagline')}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-lg">{t('quickLinks')}</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-khmerOrange transition">{t('home')}</Link></li>
              <li><Link to="/post-ad" className="hover:text-khmerOrange transition">{t('postAd')}</Link></li>
              <li><Link to="/contact" className="hover:text-khmerOrange transition">{t('contactUs')}</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold mb-4 text-lg">{t('categories')}</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/?category=1" className="hover:text-khmerOrange transition">{t('phonesTablets')}</a></li>
              <li><a href="/?category=2" className="hover:text-khmerOrange transition">{t('vehicles')}</a></li>
              <li><a href="/?category=4" className="hover:text-khmerOrange transition">{t('electronics')}</a></li>
              <li><a href="/?category=5" className="hover:text-khmerOrange transition">{t('property')}</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4 text-lg">{t('contact')}</h4>
            <p className="text-gray-400 text-sm mb-2">
              📞 {t('phoneLabel')}: <a href="tel:+94768880063" className="hover:text-khmerOrange transition">+94 768880063</a>
            </p>
            <p className="text-gray-400 text-sm mb-2">
              💬 {t('whatsappLabel')}: <a href="https://wa.me/94768880063" target="_blank" rel="noopener noreferrer" className="hover:text-khmerOrange transition">{t('chatWithUs')}</a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>{t('bottomNote')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
