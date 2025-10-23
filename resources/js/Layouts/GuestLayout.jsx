export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#D5C3BB] to-[#EAA1A1] p-4 sm:p-6">
            <div className="w-full max-w-sm sm:max-w-md bg-white/80 backdrop-blur-md shadow-lg rounded-2xl p-6 sm:p-8">
                {children}
            </div>
        </div>
    );
}
