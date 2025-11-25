import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-gradient-to-r from-starlight-gold to-orange-500 text-black shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40",
        secondary: "glass-panel text-white hover:bg-white/10",
        outline: "border-2 border-starlight-gold text-starlight-gold hover:bg-starlight-gold/10",
        ghost: "text-gray-300 hover:text-white hover:bg-white/5"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
