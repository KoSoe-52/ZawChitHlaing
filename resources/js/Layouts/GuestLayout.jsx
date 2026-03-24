import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen">
            {/* Left Branding Panel */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-green-800 via-green-700 to-green-800 flex-col justify-between p-12">
                <div className="absolute inset-0 -z-0">
                    <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-lime-400/20 rounded-full blur-3xl"></div>
                    <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-yellow-400/15 rounded-full blur-2xl"></div>
                </div>
                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-lime-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-lime-500/30">
                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 16v2m9-9h-2M4 12H2m15.364 6.364l-1.414-1.414M6.05 6.05L4.636 4.636m12.728 0l-1.414 1.414M6.05 17.95l-1.414 1.414M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        </div>
                        <span className="text-2xl font-bold text-white">စိုက်ပျိုးရေးဆေးကုမ္ပဏီ</span>
                    </Link>
                </div>
                <div className="relative z-10 space-y-6">
                    <h1 className="text-4xl font-bold text-white leading-tight">
                        စိုက်ပျိုးရေးဆေး စီမံခန့်ခွဲမှုစနစ်<br />
                        <span className="bg-gradient-to-r from-lime-400 via-emerald-400 to-green-400 bg-clip-text text-transparent">
                            
                        </span>
                    </h1>
                    <p className="text-lg text-gray-300 max-w-md">
                        တောင်သူလယ်သမားများအတွက် အရည်အသွေးမြင့်စိုက်ပျိုးရေးဆေးများနှင့် ခေတ်မီစီမံခန့်ခွဲမှုစနစ်။ 
                        ပိုးသတ်ဆေး၊ ဓာတ်မြေဩဇာ၊ ရောဂါကာကွယ်ဆေးများ သင့်တင်ဈေးနှုန်းဖြင့် ဖြန့်ချီပေးပါသည်။
                    </p>
                    <div className="flex gap-3 flex-wrap">
                        {[
                            { name: 'ပိုးသတ်ဆေး', color: 'bg-red-500/20 text-red-200 border border-red-400/30' },
                            { name: 'ဓာတ်မြေဩဇာ', color: 'bg-green-500/20 text-green-200 border border-green-400/30' },
                            { name: 'ရောဂါကာကွယ်ဆေး', color: 'bg-blue-500/20 text-blue-200 border border-blue-400/30' },
                            { name: 'သီးနှံဆေး', color: 'bg-yellow-500/20 text-yellow-200 border border-yellow-400/30' }
                        ].map((product) => (
                            <span key={product.name} className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium backdrop-blur-sm ${product.color}`}>
                                {product.name}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="relative z-10">
                    <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} စိုက်ပျိုးရေးဆေးကုမ္ပဏီ. All rights reserved.</p>
                </div>
            </div>

            {/* Right Form Panel */}
            <div className="flex w-full lg:w-1/2 flex-col items-center justify-center bg-gray-50 px-6 py-12">
                <div className="lg:hidden mb-8">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-lime-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-lime-500/30">
                            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 16v2m9-9h-2M4 12H2m15.364 6.364l-1.414-1.414M6.05 6.05L4.636 4.636m12.728 0l-1.414 1.414M6.05 17.95l-1.414 1.414M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        </div>
                        <span className="text-xl font-bold text-gray-900">စိုက်ပျိုးရေးဆေးကုမ္ပဏီ</span>
                    </Link>
                </div>

                <div className="w-full max-w-md">
                    <div className="rounded-2xl bg-white px-8 py-10 shadow-sm ring-1 ring-gray-200">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
