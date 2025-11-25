import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const AdminCreateAstrologer = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setMessage('Passwords do not match');
            return;
        }
        // TODO: Implement backend call to create astrologer
        console.log('Creating Astrologer:', formData);
        setMessage(`Astrologer account created for ${formData.email}`);
        setFormData({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh]">
            <Card className="w-full max-w-lg p-8 space-y-6 border-starlight-gold/30 shadow-starlight-gold/10">
                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-bold font-display text-white">Admin Dashboard</h2>
                    <p className="text-gray-400">Create a new Astrologer Account</p>
                </div>

                {message && (
                    <div className={`p-3 rounded-lg text-center text-sm ${message.includes('created') ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Astrologer Name"
                        type="text"
                        placeholder="Acharya Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="astrologer@cosmos.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                    />
                    <Input
                        label="Phone Number"
                        type="tel"
                        placeholder="+91..."
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                    />
                    <Input
                        label="Assign Password"
                        type="password"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                    />
                    <Input
                        label="Confirm Password"
                        type="password"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        required
                    />

                    <Button type="submit" variant="primary" className="w-full mt-4">
                        Create Account
                    </Button>
                </form>
            </Card>
        </div>
    );
};

export default AdminCreateAstrologer;
