import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ paidTransactions, customers, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [customerId, setCustomerId] = useState(filters.customer_id || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('paid-transactions.index'), { 
            search, 
            customer_id: customerId 
        }, { preserveState: true });
    };

    const handleFilterChange = (key, value) => {
        if (key === 'customer_id') setCustomerId(value);
        
        router.get(route('paid-transactions.index'), { 
            search, 
            customer_id: key === 'customer_id' ? value : customerId
        }, { preserveState: true });
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this paid transaction?')) {
            router.delete(route('paid-transactions.destroy', id));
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
                        <h2 className="text-2xl font-bold text-gray-900">Paid Transactions</h2>
                        <p className="mt-1 text-sm text-gray-500">Manage customer payment transactions</p>
                    </div>
                    <Link
                        href={route('paid-transactions.create')}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                    >
                        Add Transaction
                    </Link>
                </div>
            }
        >
            <Head title="Paid Transactions" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Search */}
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
                                            placeholder="Search by customer name or remark..."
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
                                    <button type="submit" className="rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-200 transition">
                                        Search
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Customer</th>
                                        <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Amount</th>
                                        <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Created By</th>
                                        <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Date</th>
                                        <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {paidTransactions.data.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-12 text-center text-sm text-gray-500">
                                                No paid transactions found.
                                            </td>
                                        </tr>
                                    ) : (
                                        paidTransactions.data.map((transaction) => (
                                            <tr key={transaction.id} className="hover:bg-gray-50 transition">
                                                <td className="whitespace-nowrap px-6 py-4">
                                                    <div>
                                                        <Link href={route('customers.edit', transaction.customer.id)} className="text-sm font-medium text-gray-900 hover:text-red-600">
                                                            {transaction.customer.name}
                                                        </Link>
                                                        {transaction.customer.phone && (
                                                            <p className="text-xs text-gray-400">{transaction.customer.phone}</p>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="whitespace-nowrap px-6 py-4">
                                                    <span className="text-sm font-bold text-green-600">
                                                        +{formatPrice(transaction.amount)} Ks
                                                    </span>
                                                </td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{transaction.user?.name}</td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{formatDate(transaction.created_at)}</td>
                                                <td className="whitespace-nowrap px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Link
                                                            href={route('paid-transactions.show', transaction.id)}
                                                            className="rounded-lg px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 transition"
                                                        >
                                                            View
                                                        </Link>
                                                        <Link
                                                            href={route('paid-transactions.edit', transaction.id)}
                                                            className="rounded-lg px-3 py-1.5 text-xs font-medium text-amber-600 hover:bg-amber-50 transition"
                                                        >
                                                            Edit
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDelete(transaction.id)}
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

                        {/* Pagination */}
                        {paidTransactions.links && (
                            <div className="px-6 py-4 border-t border-gray-100">
                                <div className="flex items-center justify-between">
                                    <div className="text-sm text-gray-500">
                                        Showing {paidTransactions.from || 0} to {paidTransactions.to || 0} of {paidTransactions.total} results
                                    </div>
                                    <div className="flex gap-2">
                                        {paidTransactions.links.map((link, index) => (
                                            <Link
                                                key={index}
                                                href={link.url || '#'}
                                                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                                                    link.active
                                                        ? 'bg-red-600 text-white'
                                                        : link.url
                                                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                        : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                                                }`}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
