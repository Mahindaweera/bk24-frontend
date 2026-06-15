import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

const Home = () => {
  const { t } = useTranslation();
  const [ads, setAds] = useState([]);
  const [searchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'all';

  // Load ads based on selected category
  useEffect(() => {
    let url = 'http://localhost:5001/api/items';
    if (selectedCategory !== 'all') {
      url += `?category_id=${selectedCategory}`;
    }

    axios.get(url)
      .then(res => setAds(res.data))
      .catch(err => console.error(err));
  }, [selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Ads Grid - Full Width */}
      <div className="w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">{t('recentAds')}</h2>
          <span className="text-sm text-gray-500">{t('itemsFound', { count: ads.length })}</span>
        </div>

        {ads.length === 0 ? (
          <div className="bg-white text-center py-12 rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-500">{t('noAdsFound')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ads.map((ad) => (
              <Link 
                key={ad.id} 
                to={`/items/${ad.id}`} 
                className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-200 cursor-pointer flex flex-col"
              >
                <div className="h-48 bg-gray-100 relative">
                  {ad.images && ad.images.length > 0 ? (
                    <img src={`http://localhost:5001${ad.images[0]}`} alt={ad.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-200">📸 No Image</div>
                  )}
                  <div className="absolute bottom-2 left-2 bg-khmerBlue text-white text-sm font-bold px-2.5 py-1 rounded-md shadow-md">
                    ${ad.price}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-800 text-base line-clamp-2 hover:text-khmerOrange transition">{ad.title}</h3>
                    <p className="text-xs text-gray-400 mt-1">📍 {ad.location}</p>
                  </div>
                  <div className="text-xs text-gray-400 mt-4 pt-2 border-t text-right">
                    {new Date(ad.created_at).toLocaleDateString()}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;