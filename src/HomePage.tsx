import { Head } from "zudoku/components";
import { useTranslation } from "react-i18next";
import { BookOpen, Code2, FileQuestion, FileText, Sparkles, Zap, Shield, MessageCircle } from "lucide-react";

export const HomePage = () => {
    const { t } = useTranslation();

    const navigationCards = [
        {
            title: "Usage Guide",
            description: "Learn how to integrate and use our APIs with step-by-step guides and recipes",
            icon: BookOpen,
            path: "/augenopenapi/guides",
            gradient: "from-blue-500 to-cyan-500"
        },
        {
            title: "API Reference (English)",
            description: "Complete API documentation with endpoints, parameters, and examples",
            icon: Code2,
            path: "/augenopenapi/api-en",
            gradient: "from-purple-500 to-pink-500"
        },
        {
            title: "API Reference (日本語)",
            description: "日本語での完全なAPIドキュメント",
            icon: Code2,
            path: "/augenopenapi/api-jp",
            gradient: "from-indigo-500 to-purple-500"
        },
        {
            title: "FAQ",
            description: "Find answers to frequently asked questions about our services",
            icon: FileQuestion,
            path: "/augenopenapi/faq",
            gradient: "from-green-500 to-emerald-500"
        },
        {
            title: "Changelog",
            description: "Stay updated with the latest changes, improvements, and new features",
            icon: FileText,
            path: "/augenopenapi/changelog",
            gradient: "from-orange-500 to-red-500"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
            <Head>
                <title>Home - Design and Development Documents</title>
            </Head>

            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-500/5 dark:to-purple-500/5"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
                    <div className="text-center space-y-8">
                        <div className="inline-block">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6 animate-fade-in">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                </span>
                                Documentation Hub
                            </div>
                        </div>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
                            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                                Design and Development
                            </span>
                            <span className="block mt-2 text-slate-900 dark:text-white">
                                Documents TOP
                            </span>
                        </h1>

                        <p className="max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
                            Your comprehensive resource for API integration, guides, and technical documentation.
                            Everything you need to build amazing applications.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                            <a
                                href="/augenopenapi/guides"
                                className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                            >
                                Get Started
                                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
                            </a>
                            <a
                                href="/augenopenapi/api-en"
                                className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl font-semibold shadow-md hover:shadow-lg border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 transform hover:-translate-y-0.5 transition-all duration-200"
                            >
                                View API Docs
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Links Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                        Explore Resources
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                        Navigate through our comprehensive documentation and resources
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {navigationCards.map((card, index) => (
                        <a
                            key={card.path}
                            href={card.path}
                            className="group relative bg-white dark:bg-slate-800 rounded-2xl shadow-md hover:shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden cursor-pointer transform hover:-translate-y-2 transition-all duration-300 block"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {/* Gradient overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                            {/* Card content */}
                            <div className="relative p-8">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="transform group-hover:scale-110 transition-transform duration-300">
                                        <card.icon className="w-12 h-12 text-slate-700 dark:text-slate-300" strokeWidth={1.5} />
                                    </div>
                                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${card.gradient} opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                                </div>

                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-purple-600 dark:group-hover:from-blue-400 dark:group-hover:to-purple-400 transition-all duration-300">
                                    {card.title}
                                </h3>

                                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                                    {card.description}
                                </p>

                                <div className="flex items-center text-blue-600 dark:text-blue-400 font-medium group-hover:gap-2 transition-all duration-300">
                                    <span>Learn more</span>
                                    <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
                                </div>
                            </div>

                            {/* Decorative corner */}
                            <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${card.gradient} opacity-5 rounded-bl-full`}></div>
                        </a>
                    ))}
                </div>
            </section>


            {/* Footer CTA */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pb-24">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center p-6">
                        <div className="flex justify-center mb-4">
                            <Zap className="w-12 h-12 text-blue-600 dark:text-blue-400" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Fast Integration</h3>
                        <p className="text-slate-600 dark:text-slate-300">Get up and running in minutes with our quick start guides</p>
                    </div>
                    <div className="text-center p-6">
                        <div className="flex justify-center mb-4">
                            <Shield className="w-12 h-12 text-green-600 dark:text-green-400" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Secure & Reliable</h3>
                        <p className="text-slate-600 dark:text-slate-300">Enterprise-grade security and 99.9% uptime guarantee</p>
                    </div>
                    <div className="text-center p-6">
                        <div className="flex justify-center mb-4">
                            <MessageCircle className="w-12 h-12 text-purple-600 dark:text-purple-400" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">24/7 Support</h3>
                        <p className="text-slate-600 dark:text-slate-300">Our team is here to help you succeed</p>
                    </div>
                </div>
            </section>

            <style>{`
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.6s ease-out;
                }
            `}</style>
        </div>
    );
};

export default HomePage;
