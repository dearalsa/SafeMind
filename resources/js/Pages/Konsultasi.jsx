import React from 'react';
import { Link } from '@inertiajs/react';

export default function Konsultasi() {
    return (
        <section 
            id="konsultasi"
            className="min-h-screen font-fredoka flex items-center justify-center p-4 sm:p-8 lg:p-16 pt-20"
            style={{ 
                background: 'linear-gradient(#D5C3BB, #EAA1A1)',
            }}
        >
            <div className="relative z-10 w-full max-w-4xl mx-auto px-4">
                <div 
                    className="bg-[#FFF6F5] rounded-xl shadow-2xl flex flex-col items-center justify-center"
                    style={{ 
                        padding: '4rem 2rem 4rem 2rem', 
                        minHeight: '400px',
                        position: 'relative', 
                    }} 
                >
                    <div 
                        className="absolute z-0 hidden sm:block"
                        style={{ left: '30px', bottom: '10px' }} 
                    > 
                        <img
                            src="/asset/Man.svg" 
                            alt="Ilustrasi Konsultasi Stressed" 
                            className="w-40 sm:w-48"
                            style={{ 
                                transform: 'scale(1.2) rotate(-5deg)',
                                transformOrigin: 'bottom left',
                            }}
                        />
                    </div>
                    <div 
                        className="w-full max-w-xl text-center z-10 mx-auto" 
                        style={{ paddingTop: '1rem', paddingBottom: '1rem' }}
                    >
                        <h2 className="text-3xl sm:text-4xl font-bold text-[#232020] mb-4 font-aclonica">
                            Konsultasi Kesehatan Mental
                        </h2>
                        
                        <p className="text-base sm:text-lg text-gray-700 mb-8 leading-relaxed">
                            Merasa tidak baik-baik saja? Itu hal yang wajar dan kamu tidak sendiri. Kamu bisa mulai percakapan 
                            untuk berbagi cerita.
                        </p>
                        <div className="flex justify-center">
                            <a
                            href="https://www.instagram.com/arahremaja?igsh=dzY3YzQzc3N1d2N0"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-48 px-6 py-3 bg-[#4060A9] text-white rounded-xl hover:bg-[#325AB9] transition duration-300 shadow-md text-base sm:text-lg text-center"
                            >
                            Mulai Chat
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}