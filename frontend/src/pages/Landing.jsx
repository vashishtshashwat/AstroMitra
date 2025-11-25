import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Landing = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12">
            <div className="space-y-6 max-w-4xl animate-fade-in">
                <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-starlight-gold via-purple-300 to-nebula-pink">
                        Unlock the Secrets
                    </span>
                    <br />
                    <span className="text-white">of Your Destiny</span>
                </h1>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                    Discover what the stars have aligned for you. Get personalized horoscopes,
                    compatibility reports, and cosmic guidance tailored to your unique birth chart.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mt-16">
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
