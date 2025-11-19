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
            className="group relative flex items-center justify-center h-10 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 text-white rounded-full hover:from-blue-600 hover:via-cyan-600 hover:to-teal-600 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 overflow-hidden bg-[length:200%_auto] animate-gradient w-10 hover:w-32 hover:px-4"
            aria-label="Switch language"
        >
            {/* Auto-playing Shimmer effect */}
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_3s_infinite]">
                <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12" />
            </div>

            <div className="relative flex items-center">
                <div className="relative flex items-center justify-center w-6 h-6 shrink-0">
                    {/* Flag with animation */}
                    <span
                        key={currentLang}
                        className="text-xl filter drop-shadow-sm transition-all duration-500 transform group-hover:scale-110 group-active:scale-95 animate-[enter_0.5s_ease-out_both]"
                    >
                        {currentLang === 'en' ? '🇺🇸' : '🇯🇵'}
                    </span>
                </div>

                {/* Language Display with smooth transition */}
                <div className="flex items-center gap-1.5 overflow-hidden max-w-0 opacity-0 group-hover:max-w-[100px] group-hover:opacity-100 group-hover:ml-2 transition-all duration-300 ease-in-out whitespace-nowrap">
                    <span className={`font-semibold tracking-wide transition-all duration-300 ${currentLang === 'en'
                            ? 'scale-110 opacity-100'
                            : 'scale-90 opacity-50'
                        }`}>
                        EN
                    </span>
                    <span className="opacity-60">/</span>
                    <span className={`font-semibold tracking-wide transition-all duration-300 ${currentLang === 'jp'
                            ? 'scale-110 opacity-100'
                            : 'scale-90 opacity-50'
                        }`}>
                        JP
                    </span>
                </div>
            </div>

            <style>{`
                @keyframes enter {
                    0% { transform: scale(0.5) rotate(-10deg); opacity: 0; }
                    100% { transform: scale(1) rotate(0deg); opacity: 1; }
                }
                @keyframes shimmer {
                    0% { transform: translateX(-150%); }
                    50% { transform: translateX(150%); }
                    100% { transform: translateX(150%); }
                }
                @keyframes gradient {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .animate-gradient {
                    animation: gradient 3s ease infinite;
                }
            `}</style>
        </button>
    );
};

