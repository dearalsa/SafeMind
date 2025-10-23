import { Head, Link } from '@inertiajs/react';
import NavLink from '@/Components/NavLink';
import { useState } from 'react';
import About from './About';
import Konsultasi from './Konsultasi';
import Footer from './Footer';

export default function Welcome({ auth }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <Head title="Welcome" />
            <nav className="fixed top-0 left-0 w-full flex justify-center py-4 z-50 transition-all duration-300">
                <div className="flex justify-start items-center w-[90%] sm:w-[500px] md:w-[600px] lg:w-[700px] px-4 sm:px-6 md:px-8 py-2 sm:py-3 bg-white/50 backdrop-blur-md rounded-3xl shadow-lg transition-all duration-300 mx-auto">
                    <div className="flex items-center w-full">
                        <div className="flex sm:hidden items-center">
                            <button
                                className="p-2 rounded-full text-gray-800 hover:bg-gray-100 transition"
                                onClick={() => setIsOpen(!isOpen)}
                                aria-label="Toggle Menu"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                            </button>
                        </div>

                        <div className="hidden sm:flex items-center justify-center w-full gap-8 lg:gap-12">
                            <NavLink href="/" className="text-base lg:text-lg font-fredoka text-gray-800 hover:text-[#D96B6B] transition duration-200 no-underline">Home</NavLink>
                            <NavLink href="#about" className="text-base lg:text-lg font-fredoka text-gray-800 hover:text-[#D96B6B] transition duration-200 no-underline">About</NavLink>
                            <NavLink href="#konsultasi" className="text-base lg:text-lg font-fredoka text-gray-800 hover:text-[#D96B6B] transition duration-200 no-underline">Konsultasi</NavLink>
                        </div>
                    </div>
                </div>

                {isOpen && (
                    <div className="flex flex-col gap-3 sm:hidden absolute top-[4.5rem] left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white/95 px-6 py-4 shadow-xl z-40 transition-all duration-300 ease-in-out border border-gray-100 rounded-xl">
                        <NavLink href="/" className="text-base font-fredoka text-gray-800 p-2 rounded-md transition w-full text-left" onClick={() => setIsOpen(false)}>
                            Home
                        </NavLink>
                        <NavLink href="#about" className="text-base font-fredoka text-gray-800 p-2 rounded-md transition w-full text-left" onClick={() => setIsOpen(false)}>
                            About
                        </NavLink>
                        <NavLink href="#konsultasi" className="text-base font-fredoka text-gray-800 p-2 rounded-md transition w-full text-left" onClick={() => setIsOpen(false)}>
                            Konsultasi
                        </NavLink>
                    </div>
                )}
            </nav>

            <div className="relative pt-24 min-h-screen bg-[#D5C3BB] font-fredoka flex flex-col items-center justify-center overflow-hidden">
                <img
                    src="/asset/Vector.svg"
                    alt="Background Pattern"
                    className="absolute top-0 left-0 w-full h-full object-cover opacity-60 mix-blend-multiply"
                    style={{ zIndex: 0 }}
                />

                <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start justify-center w-full max-w-7xl px-4 sm:px-8 py-12 md:py-24 gap-12">
                    <div className="order-2 md:order-1 relative w-full md:w-1/2 flex justify-center md:justify-start">
                        <img
                            src="/asset/rafiki.svg"
                            alt="Therapy illustration"
                            className="w-full max-w-sm sm:max-w-lg lg:max-w-xl xl:max-w-2xl animate-fadeIn mt-8 md:mt-0"
                            style={{ zIndex: 10 }}
                        />
                    </div>
                    <div className="order-1 md:order-2 flex flex-col items-center md:items-end text-center md:text-right gap-6 sm:gap-8 w-full md:w-1/2">
                        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#232020] leading-tight font-aclonica">
                            IT&apos;S OKAY<br />
                            <span className="block text-[#D96B6B]">TO NOT <br className="sm:hidden"/> BE OKAY</span>
                        </h1>

                        <button
                            className="w-fit px-10 sm:px-12 py-3 bg-[#4060A9] text-white rounded-full hover:bg-[#325AB9] transition duration-300 shadow-lg hover:shadow-xl text-base sm:text-lg tracking-wider"
                            onClick={() => {
                                const nextSection = document.getElementById('about');
                                if (nextSection) {
                                    nextSection.scrollIntoView({ behavior: 'smooth' });
                                } else {
                                    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
                                }
                            }}
                        >
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
            <About />
            <Konsultasi />
            <Footer />
        </>
    );
}