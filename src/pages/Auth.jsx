import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true); // Login ද Register ද කියලා මාරු කරන්න
  const [formData, setFormData] = useState({ name: '', phone: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    try {
      const response = await axios.post(`http://localhost:5001${endpoint}`, formData);
      
      if (isLogin) {
        // Login වුණොත් Token එකයි User විස්තරයි localStorage දානවා
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        setMessage('Login Successful!');
        
        // කෙලින්ම හෝම් පේජ් එකට රීඩිරෙක්ට් කරනවා
        setTimeout(() => {
          navigate('/');
          window.location.reload(); // Navbar එක update වෙන්න refresh කරනවා
        }, 1000);
      } else {
        setMessage('Registration Successful! Please login.');
        setIsLogin(true); // Register වුණාම Login form එකට හරවනවා
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-md my-16 border border-gray-100">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        {isLogin ? 'Login to ' : 'Register on '}
        <span className="text-khmerBlue">BK</span><span className="text-khmerOrange">24</span>
      </h2>

      {message && (
        <p className="mb-4 p-3 bg-orange-100 text-khmerOrange rounded-lg text-center font-medium text-sm">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Register වෙද්දී විතරක් නම ඉල්ලනවා */}
        {!isLogin && (
          <div>
            <label className="block text-sm font-semibold text-gray-700">Full Name</label>
            <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full mt-1 p-2.5 border rounded-lg focus:outline-none focus:border-khmerOrange" placeholder="Mahinda Weerasinghe" />
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold text-gray-700">Phone Number</label>
          <input type="text" name="phone" required value={formData.phone} onChange={handleChange} className="w-full mt-1 p-2.5 border rounded-lg focus:outline-none focus:border-khmerOrange" placeholder="07X XXX XXXX" />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700">Password</label>
          <input type="password" name="password" required value={formData.password} onChange={handleChange} className="w-full mt-1 p-2.5 border rounded-lg focus:outline-none focus:border-khmerOrange" placeholder="••••••••" />
        </div>

        <button type="submit" className="w-full bg-khmerOrange text-white py-2.5 rounded-lg font-bold hover:bg-orange-600 transition shadow-md mt-6">
          {isLogin ? 'Login' : 'Register Now'}
        </button>
      </form>

      <p className="text-center text-sm text-gray-600 mt-6">
        {isLogin ? "Don't have an account? " : "Already have an account? "}
        <button onClick={() => { setIsLogin(!isLogin); setMessage(''); }} className="text-khmerBlue font-bold hover:underline">
          {isLogin ? 'Register' : 'Login'}
        </button>
      </p>
    </div>
  );
};

export default Auth;