import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const zodiacSigns = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];

const CompatibilityChecker = () => {
    const [sign1, setSign1] = useState('');
    const [sign2, setSign2] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleCheckCompatibility = () => {
        if (!sign1 || !sign2) return;

        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setResult({
                score: 88,
                description: "These two signs share a deep emotional connection. While there may be occasional friction due to differing approaches to life, their core values align beautifully, creating a strong foundation for a lasting relationship."
            });
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-4xl font-bold font-display text-white mb-4 text-center">Cosmic Compatibility</h1>
            <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
                Discover how the stars influence your relationships. Select two zodiac signs to reveal their compatibility.
            </p>

            <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-12">
                    {/* Sign 1 Selection */}
                    <Card className="p-6 text-center border-2 border-transparent hover:border-starlight-gold/30 transition-all">
                        <h3 className="text-xl font-bold text-white mb-4">Your Sign</h3>
                        <select
                            value={sign1}
                            onChange={(e) => setSign1(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-starlight-gold transition-colors"
                        >
                            <option value="">Select Sign</option>
                            {zodiacSigns.map(sign => (
                                <option key={sign} value={sign} className="bg-gray-900">{sign}</option>
                            ))}
                        </select>
                    </Card>

                    {/* Action Area */}
                    <div className="text-center">
                        <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-starlight-gold to-nebula-pink flex items-center justify-center text-2xl font-bold text-white mb-6 shadow-lg shadow-purple-500/30">
                            VS
                        </div>
                        <Button
                            variant="primary"
                            onClick={handleCheckCompatibility}
                            disabled={!sign1 || !sign2 || loading}
                            className="w-full md:w-auto px-8"
                        >
                            {loading ? 'Analyzing...' : 'Check Compatibility'}
                        </Button>
                    </div>

                    {/* Sign 2 Selection */}
                    <Card className="p-6 text-center border-2 border-transparent hover:border-starlight-gold/30 transition-all">
                        <h3 className="text-xl font-bold text-white mb-4">Partner's Sign</h3>
                        <select
                            value={sign2}
                            onChange={(e) => setSign2(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-starlight-gold transition-colors"
                        >
                            <option value="">Select Sign</option>
                            {zodiacSigns.map(sign => (
                                <option key={sign} value={sign} className="bg-gray-900">{sign}</option>
                            ))}
                        </select>
                    </Card>
                </div>

                {/* Result Display */}
                {result && (
                    <Card className="p-8 text-center animate-fade-in">
                        <h2 className="text-3xl font-bold text-white mb-2">Compatibility Score</h2>
                        <div className="text-6xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-starlight-gold to-nebula-pink mb-6">
                            {result.score}%
                        </div>
                        <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
                            {result.description}
                        </p>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default CompatibilityChecker;
