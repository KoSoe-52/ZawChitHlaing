import { Head, Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const features = [
        {
            title: 'စိုက်ပျိုးရေးဆေးအမျိုးစုံ',
            description: 'ပိုးသတ်ဆေး၊ ဓာတ်မြေဩဇာ၊ ရောဂါကာကွယ်ဆေးများ အရည်အသွေးမြင့်စိုက်ပျိုးရေးလုပ်ငန်းများအတွက် လိုအပ်သမျှစုံလင်စွာရရှိနိုင်ပါသည်။',
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 16v2m9-9h-2M4 12H2m15.364 6.364l-1.414-1.414M6.05 6.05L4.636 4.636m12.728 0l-1.414 1.414M6.05 17.95l-1.414 1.414M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            ),
        },
        {
            title: 'အရည်အသွေးမြင့်ကုန်ပစ္စည်းများ',
            description: 'နိုင်ငံတကာမှ တင်သွင်းသော စိုက်ပျိုးရေးဆေးများနှင့် ဒေသထွက်အရည်အသွေးမြင့်ကုန်ပစ္စည်းများ စုစုပေါင်းရောင်းချပေးပါသည်။',
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                </svg>
            ),
        },
        {
            title: 'တောင်သူလယ်သမားများအတွက်',
            description: 'တောင်သူလယ်သမားများ၏ လိုအပ်ချက်ကို ဦးစားပေးကာ သင့်တင်ဈေးနှုန်းဖြင့် စိုက်ပျိုးရေးဆေးများရရှိနိုင်အောင် ဆောင်ရွက်ပေးပါသည်။',
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
            ),
        },
        {
            title: 'နည်းပညာပိုင်းဆောင်ရွက်ခြင်း',
            description: 'ခေတ်မီစိုက်ပျိုးရေးနည်းပညာများဖြင့် ထုတ်လုပ်သောဆေးများနှင့် သုတေသနပြုလုပ်ထားသော ဓာတ်မြေဩဇာများ ရရှိနိုင်ပါသည်။',
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3l2.25-1.313M12 12.75l-2.25-1.313M12 12.75L9.75 14.063M12 12.75l2.25 1.313M21 12.75a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 12.75m9 3l2.25 1.313m-2.25-1.313l-2.25 1.313" />
                </svg>
            ),
        },
        {
            title: 'စိုက်ပျိုးရေးအကြံပေးချက်',
            description: 'ဘာသာရပ်ကျွမ်းကျင်သော စိုက်ပျိုးရေးကျွမ်းကျင်သူများမှ လိုအပ်သောအကြံပေးချက်များနှင့် နည်းစနစ်များ တောင်းဆိုနိုင်ပါသည်။',
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18c-2.305 0-4.408.867-6 2.292m0-14.25v14.25" />
                </svg>
            ),
        },
        {
            title: 'အရောင်းအဝယ်စနစ်',
            description: 'အွန်လိုင်းစနစ်ဖြင့် မှာယူနိုင်ပြီး တစ်ဆင့်ခံ ဖုန်းနံပါတ်များဖြင့် ဆက်သွယ်မှာယူနိုင်ပါသည်။',
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
            ),
        },
    ];

    const techStack = [
        { name: 'ပိုးသတ်ဆေးများ', color: 'text-red-500' },
        { name: 'ဓာတ်မြေဩဇာများ', color: 'text-green-500' },
        { name: 'ရောဂါကာကွယ်ဆေး', color: 'text-blue-500' },
        { name: 'မြက်ခင်းသတ်ဆေး', color: 'text-yellow-500' },
        { name: 'သီးနှံဆေးများ', color: 'text-purple-500' },
    ];

    return (
        <>
            <Head title="Welcome" />
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
                {/* Sticky Navigation */}
                <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                                    <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 16v2m9-9h-2M4 12H2m15.364 6.364l-1.414-1.414M6.05 6.05L4.636 4.636m12.728 0l-1.414 1.414M6.05 17.95l-1.414 1.414M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                </div>
                                <span className="text-xl font-bold text-gray-900">စိုက်ပျိုးရေးဆေးကုမ္ပဏီ</span>
                            </div>
                            <div className="flex items-center gap-3">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="inline-flex items-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition hover:text-gray-900 hover:bg-gray-100"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="inline-flex items-center rounded-lg bg-gradient-to-r from-red-500 to-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:from-red-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                                        >
                                            Get Started
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
                    <div className="absolute inset-0 -z-10">
                        <div className="absolute top-0 -left-4 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
                        <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
                        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '4s' }}></div>
                    </div>
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                        <div className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-1.5 text-sm font-medium text-green-700 ring-1 ring-inset ring-green-200 mb-8">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            စိုက်ပျိုးရေးဆေးစနစ် စီမံခန့်ခွဲမှု
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
                            စိုက်ပျိုးရေးဆေး စီမံခန့်ခွဲမှုစနစ်
                            <span className="block bg-gradient-to-r from-green-500 via-green-600 to-blue-600 bg-clip-text text-transparent">
                               
                            </span>
                        </h1>
                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
                            တောင်သူလယ်သမားများအတွက် စိုက်ပျိုးရေးဆေးများ စီမံခန့်ခွဲရေးစနစ်။ 
                            အရည်အသွေးမြင့်ဆေးများဖြင့် သင့်တင်ဈေးနှုန်းဖြင့် ဝန်ဆေးပေးပါသည်။
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-4">
                            {!auth.user && (
                                <>
                                    <Link
                                        href={route('register')}
                                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-700 px-6 py-3 text-base font-semibold text-white shadow-lg transition-all hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                                    >
                                        စတင်အသုံးပြုရန်
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                        </svg>
                                    </Link>
                                    <a
                                        href="#features"
                                        className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-gray-700 shadow-sm ring-1 ring-gray-200 transition-all hover:bg-gray-50 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-gray-300"
                                    >
                                        ပိုမိုလေ့လာရန်
                                    </a>
                                </>
                            )}
                        </div>
                    </div>
                </section>

                {/* Tech Stack Pills */}
                <section className="py-12 border-y border-gray-100 bg-white/50">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <p className="text-center text-sm font-medium text-gray-500 mb-6">ကျွန်ုပ်တို့၏ ထုတ်ကုန်အမျိုးစုံ</p>
                        <div className="flex flex-wrap items-center justify-center gap-4">
                            {techStack.map((tech) => (
                                <div
                                    key={tech.name}
                                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold shadow-sm ring-1 ring-gray-200 transition hover:shadow-md"
                                >
                                    <span className={`text-lg ${tech.color}`}>&bull;</span>
                                    {tech.name}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features Grid */}
                <section className="py-20 sm:py-28">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                                တောင်သူလယ်သမားများအတွက် အကောင်းဆုံးဝန်ဆေးများ
                            </h2>
                            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                                အရည်အသွေးမြင့်စိုက်ပျိုးရေးဆေးများဖြင့် သင့်တင်ဈေးနှုန်းဖြင့် တောင်သူလယ်သမားများ၏ အကျိုးစီးပွားကို ဦးစားပေးပါသည်။
                            </p>
                        </div>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {features.map((feature) => (
                                <div
                                    key={feature.title}
                                    className="group relative rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-lg hover:ring-gray-300 hover:-translate-y-1"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-50 to-green-100 text-green-600 transition-transform group-hover:scale-110">
                                        {feature.icon}
                                    </div>
                                    <h3 className="mt-6 text-lg font-semibold text-gray-900">
                                        {feature.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-8 py-16 sm:px-16 sm:py-20 text-center">
                            <div className="absolute inset-0 -z-0">
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
                            </div>
                            <div className="relative z-10">
                                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                                    Ready to Build Something Great?
                                </h2>
                                <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
                                    Start building your next project with this modern full-stack starter kit.
                                </p>
                                {!auth.user && (
                                    <div className="mt-8">
                                        <Link
                                            href={route('register')}
                                            className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-gray-900 shadow-lg transition-all hover:bg-gray-100 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white/50"
                                        >
                                            Create Account
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                            </svg>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="border-t border-gray-200 bg-white/80 backdrop-blur-sm">
                    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                            <div className="flex items-center gap-2">
                                <div className="h-6 w-6 rounded-md bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
                                    <svg className="h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
                                    </svg>
                                </div>
                                <span className="text-sm font-semibold text-gray-900">ZawChitHlaing</span>
                            </div>
                            <p className="text-sm text-gray-500">
                                Laravel v{laravelVersion} &middot; PHP v{phpVersion} &middot; React 18 &middot; Inertia.js
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
