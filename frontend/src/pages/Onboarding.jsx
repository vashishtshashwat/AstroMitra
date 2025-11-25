import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const Onboarding = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [userData, setUserData] = useState({
        profilePhoto: null,
        gender: '',
        dateOfBirth: '',
        timeOfBirth: '',
        placeOfBirth: '',
        preferences: []
    });

    const PREFERENCES_OPTIONS = [
        'Career', 'Relationship', 'Marriage', 'Education', 'Health', 'Finance', 'Spiritual Growth'
    ];

    const handleUserChange = (field, value) => {
        setUserData(prev => ({ ...prev, [field]: value }));
    };

    const handleFileChange = (e, field) => {
        const file = e.target.files[0];
        handleUserChange(field, file);
    };

    const togglePreference = (pref) => {
        setUserData(prev => {
            const prefs = prev.preferences.includes(pref)
                ? prev.preferences.filter(p => p !== pref)
                : [...prev.preferences, pref];
            return { ...prev, preferences: prefs };
        });
    };

    const handleNext = (e) => {
        e.preventDefault();
        if (step < 3) {
            setStep(step + 1);
            window.scrollTo(0, 0);
        } else {
            handleSubmit();
        }
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleSubmit = () => {
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            console.log('Submitted Data:', userData);
            setIsSubmitting(false);
            navigate('/');
        }, 1500);
    };

    const renderProgressBar = () => (
        <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold font-display text-white">
                    Your Cosmic Profile
                </h2>
                <span className="text-starlight-gold font-mono">Step {step}/3</span>
            </div>
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <div
                    className="bg-gradient-to-r from-starlight-gold to-nebula-pink h-full transition-all duration-500"
                    style={{ width: `${(step / 3) * 100}%` }}
                />
            </div>
        </div>
    );

    const renderStep1 = () => (
        <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl text-starlight-gold font-medium">Basic Details</h3>

            <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300 ml-1">Profile Photo</label>
                <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                        {userData.profilePhoto ? (
                            <img src={URL.createObjectURL(userData.profilePhoto)} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-2xl">👤</span>
                        )}
                    </div>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, 'profilePhoto')}
                        className="text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-starlight-gold/10 file:text-starlight-gold hover:file:bg-starlight-gold/20"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300 ml-1">Gender</label>
                <div className="grid grid-cols-3 gap-3">
                    {['Male', 'Female', 'Other'].map((g) => (
                        <button
                            key={g}
                            type="button"
                            onClick={() => handleUserChange('gender', g)}
                            className={`p-3 rounded-xl border transition-all ${userData.gender === g
                                    ? 'bg-starlight-gold/20 border-starlight-gold text-starlight-gold'
                                    : 'border-white/10 text-gray-400 hover:bg-white/5'
                                }`}
                        >
                            {g}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderStep2 = () => (
        <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl text-starlight-gold font-medium">Birth Details</h3>
            <Input
                label="Date of Birth"
                type="date"
                value={userData.dateOfBirth}
                onChange={(e) => handleUserChange('dateOfBirth', e.target.value)}
                required
            />
            <Input
                label="Time of Birth"
                type="time"
                value={userData.timeOfBirth}
                onChange={(e) => handleUserChange('timeOfBirth', e.target.value)}
                required
            />
            <Input
                label="Place of Birth (City, Country)"
                type="text"
                placeholder="e.g., Mumbai, India"
                value={userData.placeOfBirth}
                onChange={(e) => handleUserChange('placeOfBirth', e.target.value)}
                required
            />
        </div>
    );

    const renderStep3 = () => (
        <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl text-starlight-gold font-medium">Personal Preferences</h3>
            <p className="text-gray-400 text-sm">Select the areas you are most interested in:</p>
            <div className="grid grid-cols-2 gap-3">
                {PREFERENCES_OPTIONS.map((pref) => (
                    <button
                        key={pref}
                        type="button"
                        onClick={() => togglePreference(pref)}
                        className={`p-4 rounded-xl border text-left transition-all ${userData.preferences.includes(pref)
                                ? 'bg-starlight-gold/20 border-starlight-gold text-starlight-gold'
                                : 'border-white/10 text-gray-400 hover:bg-white/5'
                            }`}
                    >
                        {pref}
                    </button>
                ))}
            </div>
        </div>
    );

    return (
        <div className="flex items-center justify-center min-h-[80vh] py-12">
            <Card className="w-full max-w-2xl p-8">
                {renderProgressBar()}

                <form onSubmit={handleNext} className="space-y-8">
                    {step === 1 && renderStep1()}
                    {step === 2 && renderStep2()}
                    {step === 3 && renderStep3()}

                    <div className="flex gap-4 pt-6 border-t border-white/10">
                        {step > 1 && (
                            <Button type="button" variant="ghost" onClick={handleBack} className="flex-1">
                                Back
                            </Button>
                        )}
                        <Button
                            type="submit"
                            variant="primary"
                            className="flex-1"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Processing...' : (step === 3 ? "Complete Setup" : "Next")}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default Onboarding;
