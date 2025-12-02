import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const UserProfile = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [userData, setUserData] = useState({
        name: 'Cosmic Traveler',
        email: 'traveler@cosmos.com',
        birthDate: '1995-08-15',
        birthTime: '14:30',
        birthPlace: 'New Delhi, India',
        zodiacSign: 'Leo'
    });

    const handleSave = (e) => {
        e.preventDefault();
        setIsEditing(false);
        // TODO: Implement API call to save user data
        console.log('Saved user data:', userData);
    };

    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-4xl font-bold font-display text-white mb-8 text-center">Your Cosmic Profile</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Sidebar */}
                <div className="lg:col-span-1">
                    <Card className="p-6 text-center">
                        <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-starlight-gold to-nebula-pink flex items-center justify-center text-5xl font-bold text-white mb-6 shadow-lg shadow-purple-500/30">
                            {userData.name[0]}
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-1">{userData.name}</h2>
                        <p className="text-starlight-gold mb-6">{userData.zodiacSign}</p>

                        <div className="space-y-3 text-left">
                            <div className="bg-white/5 p-3 rounded-lg">
                                <p className="text-xs text-gray-400">Sun Sign</p>
                                <p className="text-white font-medium">Leo ♌</p>
                            </div>
                            <div className="bg-white/5 p-3 rounded-lg">
                                <p className="text-xs text-gray-400">Moon Sign</p>
                                <p className="text-white font-medium">Aries ♈</p>
                            </div>
                            <div className="bg-white/5 p-3 rounded-lg">
                                <p className="text-xs text-gray-400">Ascendant</p>
                                <p className="text-white font-medium">Scorpio ♏</p>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Profile Details Form */}
                <div className="lg:col-span-2">
                    <Card className="p-8">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-white">Personal Information</h3>
                            <Button
                                variant="secondary"
                                onClick={() => setIsEditing(!isEditing)}
                                className="text-sm py-1 px-3"
                            >
                                {isEditing ? 'Cancel' : 'Edit Profile'}
                            </Button>
                        </div>

                        <form onSubmit={handleSave} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input
                                    label="Full Name"
                                    value={userData.name}
                                    onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                                    disabled={!isEditing}
                                />
                                <Input
                                    label="Email Address"
                                    type="email"
                                    value={userData.email}
                                    onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                                    disabled={!isEditing}
                                />
                                <Input
                                    label="Date of Birth"
                                    type="date"
                                    value={userData.birthDate}
                                    onChange={(e) => setUserData({ ...userData, birthDate: e.target.value })}
                                    disabled={!isEditing}
                                />
                                <Input
                                    label="Time of Birth"
                                    type="time"
                                    value={userData.birthTime}
                                    onChange={(e) => setUserData({ ...userData, birthTime: e.target.value })}
                                    disabled={!isEditing}
                                />
                                <div className="md:col-span-2">
                                    <Input
                                        label="Place of Birth"
                                        value={userData.birthPlace}
                                        onChange={(e) => setUserData({ ...userData, birthPlace: e.target.value })}
                                        disabled={!isEditing}
                                    />
                                </div>
                            </div>

                            {isEditing && (
                                <div className="flex justify-end pt-4 border-t border-white/10">
                                    <Button type="submit" variant="primary">
                                        Save Changes
                                    </Button>
                                </div>
                            )}
                        </form>
                    </Card>

                    <Card className="mt-8 p-8">
                        <h3 className="text-xl font-bold text-white mb-4">Account Settings</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                                <div>
                                    <p className="text-white font-medium">Email Notifications</p>
                                    <p className="text-sm text-gray-400">Receive daily horoscope updates</p>
                                </div>
                                <div className="w-12 h-6 bg-starlight-gold rounded-full relative cursor-pointer">
                                    <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
                                </div>
                            </div>
                            <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                                <div>
                                    <p className="text-white font-medium">Change Password</p>
                                    <p className="text-sm text-gray-400">Update your security credentials</p>
                                </div>
                                <Button variant="secondary" className="text-sm py-1 px-3">Update</Button>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
