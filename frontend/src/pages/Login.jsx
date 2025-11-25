import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ identifier: '', password: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        // TODO: Implement actual login logic
        console.log('Login data:', formData);
        // For demo, we assume user role. In real app, fetch role from backend.
        navigate('/onboarding', { state: { role: 'user' } });
    };

    return (
        <div className="flex items-center justify-center min-h-[70vh]">
            <Card className="w-full max-w-md p-8 space-y-6">
                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-bold font-display text-white">Welcome Back</h2>
                    <p className="text-gray-400">Enter your cosmic credentials to continue</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Email or Phone"
                        type="text"
                        placeholder="you@cosmos.com or +91..."
                        value={formData.identifier}
                        onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                    />

                    <div className="flex justify-end">
                        <Link to="/forgot-password" class="text-sm text-starlight-gold hover:underline">
                            Forgot Password?
                        </Link>
                    </div>

                    <Button type="submit" variant="primary" className="w-full">
                        Log in
                    </Button>
                </form>

                <div className="text-center text-sm text-gray-400">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-starlight-gold hover:underline font-medium">
                        Sign up
                    </Link>
                </div>
            </Card>
        </div>
    );
};

export default Login;
