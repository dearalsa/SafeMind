import React from 'react';

export default function About() {
    return (
        <section 
            id="about"
            className="min-h-screen font-fredoka flex items-center justify-center p-4 sm:p-8 lg:p-16"
            style={{ 
                background: 'linear-gradient(#D5C3BB, #EAA1A1)',
            }}
        >
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between w-full h-full gap-10 lg:gap-20 py-16">
                <div className="w-full lg:w-1/2 flex flex-col gap-6 p-4 sm:p-0">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#232020] font-aclonica leading-snug">
                        SafeMind: Tempat<br className="hidden sm:block" /> Kamu Didengar
                    </h2>

                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-lg">
                        SafeMind adalah tempat di mana kamu bisa bebas berbagi tanpa takut dihakimi. Ini adalah ruang untuk kamu, tempat di mana perasaan dan cerita kamu dihargai. Tidak ada tekanan, hanya ruang aman untuk berbicara, mendengarkan, dan merawat diri. Karena kadang, yang kita butuhkan hanyalah didengar.
                    </p>
                </div>

                <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative">
                    <img 
                        src="/asset/Brain flourishing.svg" 
                        alt="Ilustrasi seseorang dengan pikiran yang penuh warna"
                        className="w-full max-w-md lg:max-w-lg object-contain"
                    />
                </div>
            </div>
        </section>
    );
}