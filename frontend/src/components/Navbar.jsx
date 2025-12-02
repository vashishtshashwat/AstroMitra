import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="glass-panel sticky top-0 z-50 border-b border-white/10">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-starlight-gold to-nebula-pink font-display">
                    AstroMitra
                </Link>

                <div className="hidden md:flex space-x-8">
                    <Link to="/" className="text-gray-300 hover:text-starlight-gold transition-colors">Home</Link>
                    <Link to="/horoscope" className="text-gray-300 hover:text-starlight-gold transition-colors">Horoscope</Link>
                    <Link to="/compatibility" className="text-gray-300 hover:text-starlight-gold transition-colors">Compatibility</Link>
                    <Link to="/chat" className="text-gray-300 hover:text-starlight-gold transition-colors">Chat</Link>
                    <Link to="/profile" className="text-gray-300 hover:text-starlight-gold transition-colors">Profile</Link>
                </div>

                <div className="flex items-center space-x-4">
                    <Link to="/login" className="text-gray-300 hover:text-white transition-colors">Login</Link>
                    <Link
                        to="/signup"
                        className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium transition-all shadow-lg shadow-purple-500/30"
                    >
                        Get Started
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
