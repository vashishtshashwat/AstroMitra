import React from 'react';
import Card from './ui/Card';
import oneImg from '../images/one.jpg';
import twoImg from '../images/two.jpg';
import threeImg from '../images/three.jpg';
import fourImg from '../images/four.jpg';

const astrologers = [
    { name: 'Deepak', image: oneImg, specialization: 'Vedic Astrology', price: 25 },
    { name: 'Hrittik', image: twoImg, specialization: 'Numerology', price: 20 },
    { name: 'Chahit', image: threeImg, specialization: 'Tarot Reading', price: 30 },
    { name: 'Prince', image: fourImg, specialization: 'Vastu Shastra', price: 15 },
];

const OurAstrologers = () => {
    return (
        <div className="relative z-10 py-20 px-6 lg:px-20">
            <div className="max-w-7xl mx-auto text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold font-display text-starlight-gold mb-4">
                    Our Astrologers
                </h2>
                <p className="text-xl text-gray-300">
                    Connect with our top-rated experts for personalized guidance.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                {astrologers.map((astrologer, index) => (
                    <Card key={index} className="hover:!bg-gradient-to-br hover:!from-white/10 hover:!to-starlight-gold/20 hover:!scale-105 hover:!shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:!border-starlight-gold/50 transition-all duration-300 group cursor-pointer">
                        <div className="flex flex-col items-center p-4">
                            <div className="relative w-32 h-32 mb-6 rounded-full overflow-hidden border-2 border-starlight-gold/50 group-hover:border-starlight-gold transition-colors">
                                <img
                                    src={astrologer.image}
                                    alt={astrologer.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">{astrologer.name}</h3>
                            <p className="text-starlight-gold/80 text-sm uppercase tracking-wider mb-3">
                                {astrologer.specialization}
                            </p>
                            <div className="bg-white/10 px-4 py-1 rounded-full border border-white/20">
                                <p className="text-white text-sm font-semibold">
                                    ₹{astrologer.price}/min
                                </p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default OurAstrologers;
