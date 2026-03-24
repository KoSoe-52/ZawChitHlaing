import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Dashboard({ stats, recentOrders, topCustomersWithBalance }) {
    const user = usePage().props.auth.user;

    const formatPrice = (price) => {
        return Number(price).toLocaleString('en-US', { minimumFractionDigits: 0 });
    };

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const formatTime = (dateStr) => {
        return new Date(dateStr).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const mainStats = [
        {
            title: 'စုစုပေါင်း ကုန်ပစ္စည်းများ',
            value: stats.totalProducts.toLocaleString(),
            description: 'စနစ်ထဲရှိကုန်ပစ္စည်းအားလုံး',
            icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                </svg>
            ),
            color: 'bg-blue-500',
            bgColor: 'bg-blue-50',
            textColor: 'text-blue-600',
        },
        {
            title: 'စုစုပေါင်း အမှာစာများ',
            value: stats.totalOrders.toLocaleString(),
            description: 'အားလုံးသောအမှာစာများ',
            icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                </svg>
            ),
            color: 'bg-green-500',
            bgColor: 'bg-green-50',
            textColor: 'text-green-600',
        },
        {
            title: 'စုစုပေါင်း ဖောက်သည်များ',
            value: stats.totalCustomers.toLocaleString(),
            description: 'စာရင်းဝင်ဖောက်သည်အားလုံး',
            icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                </svg>
            ),
            color: 'bg-purple-500',
            bgColor: 'bg-purple-50',
            textColor: 'text-purple-600',
        },
        {
            title: 'စုစုပေါင်း အကြွေးငွေ',
            value: formatPrice(stats.netOutstandingBalance) + ' Ks',
            description: 'လက်ကျန်အကြွေးစုစုပေါင်း',
            icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            color: 'bg-red-500',
            bgColor: 'bg-red-50',
            textColor: 'text-red-600',
        },
    ];

    const todayStats = [
        {
            title: 'ဒီရက် အမှာစာများ',
            value: stats.todayOrders.toLocaleString(),
            change: stats.todayOrders > 0 ? '+' + stats.todayOrders : '0',
            changeType: 'positive',
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25" />
                </svg>
            ),
        },
        {
            title: 'ဒီရက် ဝင်ငွေ',
            value: formatPrice(stats.todayRevenue) + ' Ks',
            change: stats.todayRevenue > 0 ? '+' + formatPrice(stats.todayRevenue) : '0',
            changeType: 'positive',
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
        },
        {
            title: 'ဒီရက် ငွေရှင်းများ',
            value: formatPrice(stats.todayPaidTransactions) + ' Ks',
            change: stats.todayPaidTransactions > 0 ? '+' + formatPrice(stats.todayPaidTransactions) : '0',
            changeType: 'positive',
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a9.064 9.064 0 016 2.25c3.6 0 6.75-1.5 9-4.5 2.25-3 3-6.75 3-10.125a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75c0 3.375 1.5 7.125 3 10.125a9.064 9.064 0 006 2.25z" />
                </svg>
            ),
        },
        {
            title: 'အကြွေးရှိသောဖောက်သည်များ',
            value: stats.customersWithBalance.toLocaleString(),
            change: stats.customersWithBalance > 0 ? stats.customersWithBalance + ' ယောက်' : 'မရှိ',
            changeType: stats.customersWithBalance > 0 ? 'negative' : 'positive',
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Z" />
                </svg>
            ),
        },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
                    <p className="mt-1 text-sm text-gray-500">သင့်စီးပွားရေးလုပ်ငန်း၏ အဓိကအချက်အလက်များ</p>
                </div>
            }
        >
            <Head title="Dashboard" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Welcome Message */}
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-gray-900">
                            ကြိုဆိုပါသည်၊ {user.name}! 👋
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                            ဒီရက်ရဲ့ စီးပွားရေးအခြေအနေကို ကြည့်ရှုလိုက်ပါ
                        </p>
                    </div>

                    {/* Main Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {mainStats.map((stat, index) => (
                            <div key={index} className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-6 hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`${stat.bgColor} rounded-lg p-3`}>
                                        <div className={`${stat.textColor}`}>{stat.icon}</div>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                    <p className="text-sm font-medium text-gray-600 mt-1">{stat.title}</p>
                                    <p className="text-xs text-gray-400 mt-1">{stat.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Today's Stats */}
                    <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-6 mb-8">
                        <h3 className="text-lg font-semibold text-gray-900 mb-6">ဒီရက်အခြေအနေ</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {todayStats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="flex justify-center mb-3">
                                        <div className="bg-gray-100 rounded-lg p-3">
                                            <div className="text-gray-600">{stat.icon}</div>
                                        </div>
                                    </div>
                                    <p className="text-xl font-bold text-gray-900">{stat.value}</p>
                                    <p className="text-sm font-medium text-gray-600 mt-1">{stat.title}</p>
                                    {stat.change && (
                                        <p className={`text-xs mt-2 ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                                            {stat.change}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Recent Orders */}
                        <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold text-gray-900">နောက်ဆုံးအမှာစာများ</h3>
                                <Link
                                    href={route('orders.index')}
                                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                                >
                                    အားလုံးကြည့်ရှုရန် →
                                </Link>
                            </div>
                            <div className="space-y-4">
                                {recentOrders.length === 0 ? (
                                    <p className="text-center text-gray-500 py-8">အမှာစာများမရှိပါ</p>
                                ) : (
                                    recentOrders.map((order) => (
                                        <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                                            <div>
                                                <p className="font-medium text-gray-900">{order.order_code}</p>
                                                <p className="text-sm text-gray-500">{order.customer?.name}</p>
                                                <p className="text-xs text-gray-400">{formatDate(order.created_at)} {formatTime(order.created_at)}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-gray-900">{formatPrice(order.total_amount)} Ks</p>
                                                <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                                                    order.payment_status === 'paid' 
                                                        ? 'bg-green-100 text-green-800' 
                                                        : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                    {order.payment_status === 'paid' ? 'လက်ငင်း' : 'အကြွေး'}
                                                </span>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Top Customers with Outstanding Balance */}
                        <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold text-gray-900">အကြွေးအများဆုံးဖောက်သည်များ</h3>
                                <Link
                                    href={route('customers.index')}
                                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                                >
                                    အားလုံးကြည့်ရှုရန် →
                                </Link>
                            </div>
                            <div className="space-y-4">
                                {topCustomersWithBalance.length === 0 ? (
                                    <p className="text-center text-gray-500 py-8">လက်ကျန်ငွေရှိသောဖောက်သည်များမရှိပါ</p>
                                ) : (
                                    topCustomersWithBalance.map((customer, index) => (
                                        <div key={customer.id} className="flex items-center justify-between p-4 bg-red-50 rounded-lg hover:bg-red-100 transition">
                                            <div className="flex items-center">
                                                <div className="bg-red-100 rounded-full w-8 h-8 flex items-center justify-center mr-3">
                                                    <span className="text-red-600 font-bold text-sm">{index + 1}</span>
                                                </div>
                                                <div>
                                                    <p className="font-medium text-gray-900">{customer.name}</p>
                                                    <p className="text-sm text-gray-500">လက်ကျန်ငွေ</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-red-600">{formatPrice(customer.outstanding_balance)} Ks</p>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">လျင်မြန်သောလုပ်ငန်းများ</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <Link
                                href={route('pos.index')}
                                className="flex flex-col items-center p-4 bg-white rounded-lg hover:shadow-md transition text-center"
                            >
                                <div className="bg-blue-100 rounded-lg p-3 mb-2">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                    </svg>
                                </div>
                                <span className="text-sm font-medium text-gray-900">အမှာစာအသစ်</span>
                            </Link>
                            <Link
                                href={route('customers.create')}
                                className="flex flex-col items-center p-4 bg-white rounded-lg hover:shadow-md transition text-center"
                            >
                                <div className="bg-green-100 rounded-lg p-3 mb-2">
                                    <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                                    </svg>
                                </div>
                                <span className="text-sm font-medium text-gray-900">ဖောက်သည်အသစ်</span>
                            </Link>
                            <Link
                                href={route('paid-transactions.create')}
                                className="flex flex-col items-center p-4 bg-white rounded-lg hover:shadow-md transition text-center"
                            >
                                <div className="bg-purple-100 rounded-lg p-3 mb-2">
                                    <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a9.064 9.064 0 016 2.25c3.6 0 6.75-1.5 9-4.5 2.25-3 3-6.75 3-10.125a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75c0 3.375 1.5 7.125 3 10.125a9.064 9.064 0 006 2.25z" />
                                    </svg>
                                </div>
                                <span className="text-sm font-medium text-gray-900">ငွေရှင်းစာရင်းသို့</span>
                            </Link>
                            <Link
                                href={route('products.index')}
                                className="flex flex-col items-center p-4 bg-white rounded-lg hover:shadow-md transition text-center"
                            >
                                <div className="bg-orange-100 rounded-lg p-3 mb-2">
                                    <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                                    </svg>
                                </div>
                                <span className="text-sm font-medium text-gray-900">ကုန်ပစ္စည်းများ</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
