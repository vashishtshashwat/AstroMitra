import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    const [stars, setStars] = useState([]);

    useEffect(() => {
        const generateStars = () => {
            const newStars = [];
            for (let i = 0; i < 100; i++) {
                newStars.push({
                    id: i,
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    size: `${Math.random() * 2 + 1}px`,
                    duration: `${Math.random() * 3 + 2}s`,
                });
            }
            setStars(newStars);
        };

        generateStars();
    }, []);

    return (
        <div className="min-h-screen flex flex-col relative">
            {/* Starry Background */}
            <div className="stars">
                {stars.map((star) => (
                    <div
                        key={star.id}
                        className="star"
                        style={{
                            left: star.left,
                            top: star.top,
                            width: star.size,
                            height: star.size,
                            '--duration': star.duration,
                        }}
                    />
                ))}
            </div>

            <Navbar />

            <main className="flex-grow container mx-auto px-4 py-8 relative z-10">
                {children}
            </main>

            <footer className="py-6 text-center text-gray-400 text-sm relative z-10">
                <p>© {new Date().getFullYear()} AstroMitra. All Cosmic Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default Layout;
