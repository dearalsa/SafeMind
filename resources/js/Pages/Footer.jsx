import React from 'react';

export default function Footer() {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-[#F9F7F5] text-black py-6 font-fredoka">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h3 className="text-2xl font-aclonica text-[#D96B6B]">
                        SafeMind
                    </h3>
                    <p className="text-xs text-black mt-1">
                        &copy; {currentYear} SafeMind. All rights reserved.
                    </p>
                </div>               
            </div>
        </footer>
    );
}
