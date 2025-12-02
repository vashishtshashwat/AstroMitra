import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import handImg from '../images/hand.png';
import handBgImg from '../images/hand_bg.png';
import OurAstrologers from '../components/OurAstrologers';

const Landing = () => {
    return (
        <div className="relative min-h-screen overflow-hidden">
            {/* Background Animation */}
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between min-h-screen px-6 lg:px-20">
                {/* Left Column: Text and Buttons */}
                <div className="flex-1 space-y-8 text-left max-w-2xl animate-fade-in">
                    <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-starlight-gold via-purple-300 to-nebula-pink">
                            Unlock the Secrets
                        </span>
                        <br />
                        <span className="text-white">of Your Destiny</span>
                    </h1>
                    <p className="text-xl text-gray-300 leading-relaxed">
                        Discover what the stars have aligned for you. Get personalized horoscopes,
                        compatibility reports, and cosmic guidance tailored to your unique birth chart.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Link to="/signup">
                            <Button variant="primary" className="w-full sm:w-auto text-lg px-8">
                                Start Your Journey
                            </Button>
                        </Link>
                        <Link to="/login">
                            <Button variant="secondary" className="w-full sm:w-auto text-lg px-8">
                                Existing User
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Right Column: Images */}
                <div className="flex-1 relative flex items-center justify-center h-[500px] w-full mt-12 lg:mt-0">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <img
                            src={handBgImg}
                            alt="Zodiac Background"
                            className="w-[500px] h-[500px] max-w-none opacity-50 animate-spin-slow"
                        />
                    </div>
                    <img
                        src={handImg}
                        alt="Hand"
                        className="relative z-10 w-[250px] object-contain"
                    />
                </div>
            </div>

            {/* Feature Cards Section - Below the hero section */}
            <div className="relative z-10 pb-20 px-6 lg:px-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-7xl mx-auto">
                    <FeatureCard
                        title="Daily Horoscopes"
                        description="Get daily insights based on your sun and rising signs."
                        icon="✨"
                    />
                    <FeatureCard
                        title="Birth Chart Analysis"
                        description="Deep dive into your personality with a full natal chart reading."
                        icon="🔮"
                    />
                    <FeatureCard
                        title="Compatibility Match"
                        description="Find out how your stars align with your partner or friends."
                        icon="❤️"
                    />
                </div>
            </div>

            {/* Our Astrologers Section */}
            <OurAstrologers />
        </div>
    );
};

const FeatureCard = ({ title, description, icon }) => (
    <Card className="hover:bg-white/10 transition-colors cursor-default text-left">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold text-starlight-gold mb-2">{title}</h3>
        <p className="text-gray-400">{description}</p>
    </Card>
);

export default Landing;
