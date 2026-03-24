import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Pagination from '@/Components/Pagination';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ orders, customers, filters }) {
    const { flash } = usePage().props;
    const [search, setSearch] = useState(filters.search || '');
    const [customerId, setCustomerId] = useState(filters.customer_id || '');
    const [paymentStatus, setPaymentStatus] = useState(filters.payment_status || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('orders.index'), { 
            search, 
            customer_id: customerId, 
            payment_status: paymentStatus 
        }, { preserveState: true });
    };

    const handleFilterChange = (key, value) => {
        if (key === 'customer_id') setCustomerId(value);
        if (key === 'payment_status') setPaymentStatus(value);
        
        router.get(route('orders.index'), { 
            search, 
            customer_id: key === 'customer_id' ? value : customerId,
            payment_status: key === 'payment_status' ? value : payment_status
        }, { preserveState: true });
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this order? All related transactions will also be deleted.')) {
            router.delete(route('orders.destroy', id));
        }
    };

    const formatPrice = (price) => {
        return Number(price).toLocaleString('en-US', { minimumFractionDigits: 0 });
    };

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Orders</h2>
                        <p className="mt-1 text-sm text-gray-500">View all order history</p>
                    </div>
                    <Link
                        href={route('pos.index')}
                        className="inline-flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-red-600"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                        New Order (POS)
                    </Link>
                </div>
            }
        >
            <Head title="Orders" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {flash?.success && (
                        <div className="mb-6 rounded-xl bg-green-50 p-4 text-sm text-green-700 ring-1 ring-green-200">
                            {flash.success}
                        </div>
                    )}

                    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
                        <div className="p-6 border-b border-gray-100">
                            <form onSubmit={handleSearch} className="space-y-4">
                                <div className="flex flex-wrap gap-3">
                                    <div className="relative flex-1 min-w-[200px] max-w-sm">
                                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" /></svg>
                                        <input
                                            type="text"
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            placeholder="Search by order code or customer..."
                                            className="w-full rounded-lg px-3 py-2 border border-gray-500 pl-10 pr-4 text-sm focus:border-red-300 focus:ring-red-200"
                                        />
                                    </div>
                                    <select
                                        value={customerId}
                                        onChange={(e) => handleFilterChange('customer_id', e.target.value)}
                                        className="rounded-lg px-3 py-2 border border-gray-500 text-sm focus:border-red-300 focus:ring-red-200"
                                    >
                                        <option value="">All Customers</option>
                                        {customers.map((customer) => (
                                            <option key={customer.id} value={customer.id}>
                                                {customer.name} {customer.phone ? `(${customer.phone})` : ''}
                                            </option>
                                        ))}
                                    </select>
                                    <select
                                        value={paymentStatus}
                                        onChange={(e) => handleFilterChange('payment_status', e.target.value)}
                                        className="rounded-lg px-3 py-2 border border-gray-500 text-sm focus:border-red-300 focus:ring-red-200"
                                    >
                                        <option value="">All Payment Status</option>
                                        <option value="paid">Paid</option>
                                        <option value="credit">Credit</option>
                                    </select>
                                    <button type="submit" className="rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-200 transition">
                                        Search
                                    </button>
                                </div>
                            </form>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Order Code</th>
                                        <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Customer</th>
                                        <th className="px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">Payment</th>
                                        <th className="px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">Items</th>
                                        <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">Total</th>
                                        <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Created By</th>
                                        <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Date</th>
                                        <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {orders.data.length === 0 ? (
                                        <tr>
                                            <td colSpan={8} className="px-6 py-12 text-center text-sm text-gray-500">
                                                No orders found.
                                            </td>
                                        </tr>
                                    ) : (
                                        orders.data.map((order) => (
                                            <tr key={order.id} className="hover:bg-gray-50 transition">
                                                <td className="whitespace-nowrap px-6 py-4">
                                                    <Link href={route('orders.show', order.id)} className="inline-flex rounded-md bg-blue-50 px-2.5 py-1 text-xs font-mono font-semibold text-blue-700 hover:bg-blue-100 transition">
                                                        {order.order_code}
                                                    </Link>
                                                </td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">
                                                    {order.customer?.name || <span className="text-gray-400">Walk-in</span>}
                                                </td>
                                                <td className="whitespace-nowrap px-6 py-4 text-center">
                                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                        order.payment_status === 'paid'
                                                            ? 'bg-green-100 text-green-800'
                                                            : 'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                        {order.payment_status === 'paid' ? 'Paid' : 'Credit'}
                                                    </span>
                                                </td>
                                                <td className="whitespace-nowrap px-6 py-4 text-center">
                                                    <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                                                        {order.transactions_count}
                                                    </span>
                                                </td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-right font-bold text-gray-900">{formatPrice(order.total_amount)} Ks</td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{order.user?.name}</td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{formatDate(order.created_at)}</td>
                                                <td className="whitespace-nowrap px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Link
                                                            href={route('orders.show', order.id)}
                                                            className="rounded-lg px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 transition"
                                                        >
                                                            View
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDelete(order.id)}
                                                            className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="px-6 pb-4">
                            <Pagination links={orders.links} />
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
