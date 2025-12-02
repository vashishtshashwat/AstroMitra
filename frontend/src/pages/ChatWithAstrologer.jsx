import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const ChatWithAstrologer = () => {
    const [message, setMessage] = useState('');
    const [chatHistory, setChatHistory] = useState([
        { sender: 'astrologer', text: 'Hello! I am Pandit Ji. How can I help you today?' }
    ]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!message.trim()) return;

        const newHistory = [...chatHistory, { sender: 'user', text: message }];
        setChatHistory(newHistory);
        setMessage('');

        // Simulate astrologer response
        setTimeout(() => {
            setChatHistory(prev => [...prev, { sender: 'astrologer', text: 'I see interesting alignments in your chart. Tell me more.' }]);
        }, 1000);
    };

    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-4xl font-bold font-display text-white mb-8 text-center">Chat with Astrologer</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Astrologer List / Sidebar */}
                <div className="lg:col-span-1 space-y-4">
                    <Card className="p-4">
                        <h3 className="text-xl font-bold text-white mb-4">Available Astrologers</h3>
                        <div className="space-y-3">
                            {['Pandit Ji', 'Acharya Sharma', 'Guru Verma'].map((name, index) => (
                                <div key={index} className="flex items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-colors">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-starlight-gold to-nebula-pink flex items-center justify-center text-white font-bold mr-3">
                                        {name[0]}
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">{name}</p>
                                        <p className="text-xs text-green-400">Online</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Chat Interface */}
                <div className="lg:col-span-2">
                    <Card className="h-[600px] flex flex-col p-0 overflow-hidden">
                        {/* Chat Header */}
                        <div className="p-4 border-b border-white/10 bg-white/5 flex items-center">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-starlight-gold to-nebula-pink flex items-center justify-center text-white font-bold mr-3">
                                P
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">Pandit Ji</h3>
                                <p className="text-xs text-starlight-gold">Vedic Astrologer • 15 years exp</p>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {chatHistory.map((msg, index) => (
                                <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] p-3 rounded-lg ${msg.sender === 'user'
                                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-tr-none'
                                            : 'bg-white/10 text-gray-200 rounded-tl-none'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-white/10 bg-white/5">
                            <form onSubmit={handleSendMessage} className="flex gap-2">
                                <div className="flex-1">
                                    <Input
                                        placeholder="Type your question..."
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        className="mb-0"
                                    />
                                </div>
                                <Button type="submit" variant="primary">
                                    Send
                                </Button>
                            </form>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ChatWithAstrologer;
