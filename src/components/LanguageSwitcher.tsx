import React from 'react';
import { useTranslation } from 'react-i18next';

export const LanguageSwitcher: React.FC = () => {
    const { i18n } = useTranslation();
    const currentLang = i18n.language || 'en';

    const toggleLanguage = () => {
        const newLang = currentLang === 'en' ? 'jp' : 'en';
        i18n.changeLanguage(newLang);
    };

    return (
        <button
            onClick={toggleLanguage}
            className="group relative flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 text-white rounded-full hover:from-blue-600 hover:via-cyan-600 hover:to-teal-600 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 overflow-hidden bg-[length:200%_auto] animate-gradient"
            aria-label="Switch language"
        >
            {/* Auto-playing Shimmer effect */}
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_3s_infinite]">
                <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12" />
            </div>

            <div className="relative flex items-center gap-2">
                <div className="relative">
                    {/* Globe Icon with animation */}
                    <svg
                        className="w-5 h-5 animate-spin-slow"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                    {/* Constant subtle pulse ring */}
                    <div className="absolute -inset-2 bg-white/20 rounded-full animate-ping-slow opacity-75" />
                </div>

                {/* Language Display with smooth transition */}
                <div className="flex items-center gap-1.5">
                    <span className={`font-semibold tracking-wide transition-all duration-300 ${
                        currentLang === 'en' 
                            ? 'scale-110 opacity-100' 
                            : 'scale-90 opacity-50'
                    }`}>
                        EN
                    </span>
                    <span className="opacity-60">/</span>
                    <span className={`font-semibold tracking-wide transition-all duration-300 ${
                        currentLang === 'jp' 
                            ? 'scale-110 opacity-100' 
                            : 'scale-90 opacity-50'
                    }`}>
                        JP
                    </span>
                </div>
            </div>

            <style>{`
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes shimmer {
                    0% { transform: translateX(-150%); }
                    50% { transform: translateX(150%); }
                    100% { transform: translateX(150%); }
                }
                @keyframes ping-slow {
                    75%, 100% { transform: scale(2); opacity: 0; }
                }
                @keyframes gradient {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .animate-spin-slow {
                    animation: spin-slow 8s linear infinite;
                }
                .animate-gradient {
                    animation: gradient 3s ease infinite;
                }
                .animate-ping-slow {
                    animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
                }
            `}</style>
        </button>
    );
};

