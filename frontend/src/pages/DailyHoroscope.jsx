import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import handImg from '../images/hand.png';
import handBgImg from '../images/hand_bg.png';

const zodiacSigns = [
    { name: 'Aries', date: 'Mar 21 - Apr 19', icon: '♈' },
    { name: 'Taurus', date: 'Apr 20 - May 20', icon: '♉' },
    { name: 'Gemini', date: 'May 21 - Jun 20', icon: '♊' },
    { name: 'Cancer', date: 'Jun 21 - Jul 22', icon: '♋' },
    { name: 'Leo', date: 'Jul 23 - Aug 22', icon: '♌' },
    { name: 'Virgo', date: 'Aug 23 - Sep 22', icon: '♍' },
    { name: 'Libra', date: 'Sep 23 - Oct 22', icon: '♎' },
    { name: 'Scorpio', date: 'Oct 23 - Nov 21', icon: '♏' },
    { name: 'Sagittarius', date: 'Nov 22 - Dec 21', icon: '♐' },
    { name: 'Capricorn', date: 'Dec 22 - Jan 19', icon: '♑' },
    { name: 'Aquarius', date: 'Jan 20 - Feb 18', icon: '♒' },
    { name: 'Pisces', date: 'Feb 19 - Mar 20', icon: '♓' },
];

const DailyHoroscope = () => {
    const [selectedSign, setSelectedSign] = useState(null);

    React.useEffect(() => {
        window.scrollTo(0, 0);
    }, [selectedSign]);

    return (
        <div className="min-h-screen overflow-hidden relative">
            <div className="container mx-auto px-6 py-12 relative z-10">
                <h1 className="text-4xl font-bold font-display text-white mb-4 text-center">Daily Horoscope</h1>
                <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
                    Select your zodiac sign to reveal what the stars have aligned for you today.
                </p>

                {!selectedSign ? (
                    <div className="relative w-full h-[1200px] hidden lg:block">
                        {/* Central Images */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                            <div className="relative flex items-center justify-center">
                                <img
                                    src={handBgImg}
                                    alt="Zodiac Background"
                                    className="w-[600px] h-[600px] max-w-none opacity-50 animate-spin-slow"
                                />
                                <img
                                    src={handImg}
                                    alt="Hand"
                                    className="absolute z-10 w-[300px] object-contain"
                                />
                            </div>
                        </div>

                        {/* Zodiac Signs in Circle */}
                        {zodiacSigns.map((sign, index) => {
                            const angle = (index * 30 - 90) * (Math.PI / 180); // Start from top (-90 deg)
                            const radius = 480; // Increased radius for better separation
                            const x = Math.cos(angle) * radius;
                            const y = Math.sin(angle) * radius;

                            return (
                                <div
                                    key={sign.name}
                                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                                    style={{
                                        marginLeft: `${x}px`,
                                        marginTop: `${y}px`,
                                    }}
                                >
                                    <Card
                                        className="w-52 p-4 cursor-pointer bg-[#1a0b2e]/80 hover:bg-[#2d1b4e] border border-purple-500/30 hover:border-starlight-gold/50 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_25px_rgba(147,51,234,0.3)] group backdrop-blur-xl rounded-xl"
                                        onClick={() => setSelectedSign(sign)}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="text-2xl text-starlight-gold group-hover:text-white transition-colors drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
                                                {sign.icon}
                                            </div>
                                            <div className="text-left">
                                                <h3 className="text-base font-bold text-white group-hover:text-starlight-gold transition-colors tracking-wide">
                                                    {sign.name.toUpperCase()}
                                                </h3>
                                                <p className="text-[10px] text-purple-200 uppercase tracking-widest font-semibold">
                                                    {sign.date}
                                                </p>
                                            </div>
                                        </div>
                                    </Card>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="max-w-3xl mx-auto">
                        <Button
                            variant="secondary"
                            onClick={() => setSelectedSign(null)}
                            className="mb-6"
                        >
                            ← Back to Signs
                        </Button>

                        <Card className="p-8">
                            <div className="flex items-center mb-6 border-b border-white/10 pb-6">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-starlight-gold to-nebula-pink flex items-center justify-center text-3xl text-white font-bold mr-6">
                                    {selectedSign.icon}
                                </div>
                                <div>
                                    <h2 className="text-3xl font-bold text-white">{selectedSign.name}</h2>
                                    <p className="text-starlight-gold">{selectedSign.date}</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Today's Forecast</h3>
                                    <p className="text-gray-300 leading-relaxed">
                                        The planetary alignment today suggests a surge of creative energy. You may find yourself inspired to take on new projects or revisit old ones with a fresh perspective. However, be mindful of your communication, as Mercury's position might lead to misunderstandings if you're not clear. Trust your intuition but verify the facts.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                                    <div className="bg-white/5 p-4 rounded-lg">
                                        <h4 className="text-starlight-gold font-bold mb-1">Love</h4>
                                        <p className="text-white">85%</p>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-lg">
                                        <h4 className="text-starlight-gold font-bold mb-1">Career</h4>
                                        <p className="text-white">92%</p>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-lg">
                                        <h4 className="text-starlight-gold font-bold mb-1">Health</h4>
                                        <p className="text-white">78%</p>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>
                )}

                {/* Mobile Grid View (Hidden on Desktop) */}
                {!selectedSign && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:hidden">
                        {zodiacSigns.map((sign) => (
                            <Card
                                key={sign.name}
                                className="p-4 text-center cursor-pointer hover:bg-white/10 transition-all hover:scale-105 group"
                                onClick={() => setSelectedSign(sign)}
                            >
                                <div className="text-3xl mb-2 group-hover:text-starlight-gold transition-colors">{sign.icon}</div>
                                <h3 className="text-lg font-bold text-white mb-1">{sign.name}</h3>
                                <p className="text-xs text-gray-400">{sign.date}</p>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DailyHoroscope;
