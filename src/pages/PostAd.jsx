import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PostAd = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [message, setMessage] = useState('');
  
  const [formData, setFormData] = useState({
    title: '', description: '', price: '', category_id: '', sub_category_id: '', location: 'Phnom Penh', phone: '', telegram: ''
  });
  const [images, setImages] = useState([]);

  // 1. මුලින්ම සේරම Main Categories ටික API එකෙන් ගන්නවා
  useEffect(() => {
    axios.get('http://localhost:5001/api/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.error("Error loading categories:", err));
  }, []);

  // 2. Main Category එකක් තෝරපු ගමන් ඒකට අදාළ Sub-categories ටික ලෝඩ් කරනවා
  const handleCategoryChange = (e) => {
    const catId = e.target.value;
    setFormData({ ...formData, category_id: catId, sub_category_id: '' }); // පරණ subcategory reset කරනවා
    setSubCategories([]);

    if (catId) {
      axios.get(`http://localhost:5001/api/subcategories/${catId}`)
        .then(res => setSubCategories(res.data))
        .catch(err => console.error("Error loading subcategories:", err));
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImages(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    if (!token) {
      setMessage("Please login first to post an ad!");
      return;
    }

    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('price', formData.price);
    data.append('category_id', formData.category_id);
    data.append('sub_category_id', formData.sub_category_id);
    data.append('location', formData.location);
    data.append('phone', formData.phone);
    data.append('telegram', formData.telegram);
    
    for (let i = 0; i < images.length; i++) {
      data.append('images', images[i]);
    }

    try {
      await axios.post('http://localhost:5001/api/items', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`
        }
      });
      setMessage("Ad posted successfully!");
      setTimeout(() => navigate('/'), 1500);
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md my-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2 text-center">
        Post Your Ad on <span className="text-khmerBlue">BK</span><span className="text-khmerOrange">24</span>
      </h2>
      
      {message && <p className="mb-4 p-3 bg-orange-100 text-khmerOrange rounded-lg text-center font-medium">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
        <div>
          <label className="block text-sm font-semibold text-gray-700">Ad Title *</label>
          <input type="text" name="title" required value={formData.title} onChange={handleChange} className="w-full mt-1 p-2.5 border rounded-lg focus:outline-none" placeholder="e.g., iPhone 13 Pro Max for sale" />
        </div>

        {/* 🔄 ඩයිනමික් කැටගරි ඩ්‍රොප්ඩවුන් දෙක */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700">Main Category *</label>
            <select name="category_id" required value={formData.category_id} onChange={handleCategoryChange} className="w-full mt-1 p-2.5 border rounded-lg bg-white">
              <option value="">Select Category</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700">Sub Category *</label>
            <select name="sub_category_id" required value={formData.sub_category_id} onChange={handleChange} disabled={!formData.category_id} className="w-full mt-1 p-2.5 border rounded-lg bg-white disabled:bg-gray-100">
              <option value="">Select Sub Category</option>
              {subCategories.map(sub => (
                <option key={sub.id} value={sub.id}>{sub.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700">Price ($) *</label>
            <input type="number" name="price" required value={formData.price} onChange={handleChange} className="w-full mt-1 p-2.5 border rounded-lg focus:outline-none" placeholder="Price in USD" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700">Location *</label>
            <input type="text" name="location" required value={formData.location} onChange={handleChange} className="w-full mt-1 p-2.5 border rounded-lg" placeholder="e.g., Phnom Penh" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700">Photos (Max 5) *</label>
          <input type="file" multiple accept="image/*" onChange={handleImageChange} className="w-full mt-1 text-sm text-gray-500" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700">Contact Number *</label>
            <input type="text" name="phone" required value={formData.phone} onChange={handleChange} className="w-full mt-1 p-2.5 border rounded-lg" placeholder="07X XXX XXXX" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700">Telegram Username</label>
            <input type="text" name="telegram" value={formData.telegram} onChange={handleChange} className="w-full mt-1 p-2.5 border rounded-lg" placeholder="@username" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700">Description</label>
          <textarea name="description" rows="4" value={formData.description} onChange={handleChange} className="w-full mt-1 p-2.5 border rounded-lg focus:outline-none" placeholder="Describe your item..."></textarea>
        </div>

        <button type="submit" className="w-full bg-khmerOrange text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition shadow-md">
          Publish Ad Now
        </button>
      </form>
    </div>
  );
};

export default PostAd;