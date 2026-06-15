import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; // <-- Import i18n hook
import axios from 'axios';

const Navbar = () => {
  const { t, i18n } = useTranslation(); // t කියන්නේ translation function එක
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [categories, setCategories] = useState([]);

  // Fetch categories
  useEffect(() => {
    axios.get('http://localhost:5001/api/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
    window.location.reload();
  };

  // භාෂාව මාරු කරන function එක
  const changeLanguage = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  // Map category IDs to translation keys
  const getCategoryTranslation = (categoryId) => {
    const categoryMap = {
      1: 'phonesTablets',
      2: 'vehicles',
      3: 'jobs',
      4: 'electronics',
      5: 'property'
    };
    return categoryMap[categoryId];
  };

  return (
    <>
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          
          {/* LOGO */}
          <Link to="/" className="text-2xl font-bold text-khmerBlue tracking-wider cursor-pointer">
            BK<span className="text-khmerOrange">24</span>
          </Link>

          {/* SEARCH BAR */}
          <div className="flex-1 max-w-xl mx-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder={t('searchPlaceholder')} // ඩයිනමික් වචන
                className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-khmerOrange" 
              />
              <button className="absolute right-2 top-2 text-gray-500 hover:text-khmerOrange">🔍</button>
            </div>
          </div>

          {/* ACTION BUTTONS & LANGUAGE SWITCHER */}
          <div className="flex items-center space-x-4">
            
            {/* 🌐 LANGUAGE DROPDOWN */}
            <select 
              onChange={changeLanguage} 
              value={i18n.language} 
              className="border p-1.5 rounded-lg text-sm bg-gray-50 cursor-pointer focus:outline-none"
            >
              <option value="en">English</option>
              <option value="si">සිංහල</option>
              <option value="ta">தமிழ்</option>
            </select>

            {token ? (
              <div className="flex items-center space-x-3">
                <span className="text-gray-700 font-medium">Hi!</span>
                <button onClick={handleLogout} className="text-red-500 font-medium hover:underline">
                  {t('logout')}
                </button>
              </div>
            ) : (
              <Link to="/auth" className="text-gray-700 font-medium hover:text-khmerOrange transition">
                {t('login')}
              </Link>
            )}

            <Link to="/contact" className="text-gray-700 font-medium hover:text-khmerOrange transition">
              Contact
            </Link>
            
            <Link to="/post-ad" className="bg-khmerOrange text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-600 transition duration-200 shadow-md flex items-center text-sm">
              <span className="mr-1 text-lg font-bold">+</span> {t('postAd')}
            </Link>
          </div>

        </div>
      </nav>

      {/* CATEGORIES BAR */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center space-x-2 overflow-x-auto pb-2">
            <Link
              to="/"
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-orange-100 text-khmerOrange font-semibold whitespace-nowrap hover:bg-orange-200 transition"
            >
              <span className="text-lg">📱</span>
              <span className="text-sm">{t('allCategories')}</span>
            </Link>

            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/?category=${cat.id}`}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-700 font-medium whitespace-nowrap hover:bg-gray-100 transition"
              >
                <span className="text-lg">{cat.icon}</span>
                <span className="text-sm">{t(getCategoryTranslation(cat.id))}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;