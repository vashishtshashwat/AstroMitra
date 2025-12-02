import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Onboarding from './pages/Onboarding';
import AdminCreateAstrologer from './pages/AdminCreateAstrologer';
import ChatWithAstrologer from './pages/ChatWithAstrologer';
import DailyHoroscope from './pages/DailyHoroscope';
import CompatibilityChecker from './pages/CompatibilityChecker';
import UserProfile from './pages/UserProfile';
import './index.css';

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/onboarding" element={<Onboarding />} />
                    <Route path="/admin/create-astrologer" element={<AdminCreateAstrologer />} />
                    <Route path="/chat" element={<ChatWithAstrologer />} />
                    <Route path="/horoscope" element={<DailyHoroscope />} />
                    <Route path="/compatibility" element={<CompatibilityChecker />} />
                    <Route path="/profile" element={<UserProfile />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;
