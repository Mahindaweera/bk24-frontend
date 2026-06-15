import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PostAd from './pages/PostAd';
import Auth from './pages/Auth';
import AdDetail from './pages/AdDetail'; // <-- පියවර 2: Import AdDetail
import Contact from './pages/Contact'; // <-- Import Contact page

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post-ad" element={<PostAd />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/items/:id" element={<AdDetail />} /> {/* <-- පියවර 2: Dynamic Route එක */}
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;