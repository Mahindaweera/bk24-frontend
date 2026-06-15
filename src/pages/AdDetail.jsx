import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const AdDetail = () => {
  const { id } = useParams(); // URL එකෙන් Ad ID එක ගන්නවා (e.g., /items/1)
  const [ad, setAd] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdDetail = async () => {
      try {
        const response = await axios.get(`http://localhost:5001/api/items/${id}`);
        setAd(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching ad details:", error);
        setLoading(false);
      }
    };
    fetchAdDetail();
  }, [id]);

  if (loading) return <div className="text-center py-12 font-medium">Loading ad details...</div>;
  if (!ad) return <div className="text-center py-12 font-medium text-red-500">Ad not found!</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Back Button */}
      <Link to="/" className="text-sm text-khmerBlue hover:underline mb-4 inline-block">
        ← Back to Home
      </Link>

      <div className="flex flex-col lg:flex-row gap-8 mt-2">
        
        {/* LEFT SIDE: Image & Description */}
        <div className="flex-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          {/* Main Image */}
          <div className="w-full h-96 bg-gray-50 rounded-lg overflow-hidden mb-6 flex items-center justify-center border">
            {ad.images && ad.images.length > 0 ? (
              <img 
                src={`http://localhost:5001${ad.images[0]}`} 
                alt={ad.title} 
                className="w-full h-full object-contain"
              />
            ) : (
              <span className="text-gray-400">📸 No Image Available</span>
            )}
          </div>

          {/* Title & Meta */}
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{ad.title}</h1>
          <div className="flex space-x-4 text-xs text-gray-400 mb-6 border-b pb-4">
            <span>📍 Location: {ad.location}</span>
            <span>📁 Category: {ad.category}</span>
            <span>📅 Posted: {new Date(ad.created_at).toLocaleDateString()}</span>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Description</h3>
            <p className="text-gray-600 whitespace-pre-line leading-relaxed">{ad.description || "No description provided."}</p>
          </div>
        </div>

        {/* RIGHT SIDE: Price & Seller Contact Box (Khmer24 Style) */}
        <div className="w-full lg:w-80 space-y-4">
          
          {/* Price Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <span className="text-sm text-gray-400 block mb-1">Price</span>
            <span className="text-3xl font-black text-khmerOrange">${ad.price}</span>
          </div>

          {/* Seller Profile & Contacts */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-md font-bold text-gray-800 mb-4 border-b pb-2">Seller Information</h3>
            
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center font-bold text-lg">
                {ad.seller_name ? ad.seller_name[0].toUpperCase() : 'U'}
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">{ad.seller_name || "Member"}</h4>
                <span className="text-xs text-gray-400">Verified Seller</span>
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="space-y-2 pt-2">
              <a 
                href={`tel:${ad.phone}`} 
                className="w-full bg-khmerBlue text-white py-2.5 rounded-lg font-semibold text-center block hover:bg-blue-700 transition shadow-sm text-sm"
              >
                📞 Call: {ad.phone}
              </a>
              
              {ad.telegram && (
                <a 
                  href={`https://t.me/${ad.telegram.replace('@', '')}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-full bg-sky-500 text-white py-2.5 rounded-lg font-semibold text-center block hover:bg-sky-600 transition shadow-sm text-sm"
                >
                  ✈️ Telegram Chat
                </a>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AdDetail;