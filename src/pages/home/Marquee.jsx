import React from 'react';

const Marquee = () => {
    // The text content from your image
    const content = "Spring Clearance Event: Save Up to 70%";

    return (
        <div className="bg-[#fdf9be] py-3 border-y border-black/5 overflow-hidden flex whitespace-nowrap">
            {/* The animation container - we use two sets to create a seamless loop */}
            <div className="flex animate-marquee items-center">
                {[...Array(10)].map((_, i) => (
                    <span key={i} className="flex items-center mx-4 text-sm font-medium uppercase tracking-wider text-neutral-800">
                        <span className="mr-4 text-lg">⚡</span>
                        {content}
                    </span>
                ))}
            </div>
            
            {/* Duplicate set for seamless looping */}
            <div className="flex animate-marquee items-center" aria-hidden="true">
                {[...Array(10)].map((_, i) => (
                    <span key={i} className="flex items-center mx-4 text-sm font-medium uppercase tracking-wider text-neutral-800">
                        <span className="mr-4 text-lg">⚡</span>
                        {content}
                    </span>
                ))}
            </div>

            {/* Custom Animation Styles */}
            <style>
                {`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-100%); }
                }
                .animate-marquee {
                    animation: marquee 30s linear infinite;
                }
                `}
            </style>
        </div>
    );
};

export default Marquee;