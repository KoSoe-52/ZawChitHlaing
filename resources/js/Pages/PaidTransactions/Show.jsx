import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ paidTransaction }) {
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
                    <div className="flex items-center gap-4">
                        <Link href={route('paid-transactions.index')} className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" /></svg>
                        </Link>
                        <h2 className="text-2xl font-bold text-gray-900">Transaction Details</h2>
                    </div>
                    <div className="flex items-center gap-2">
                        <Link
                            href={route('paid-transactions.edit', paidTransaction.id)}
                            className="rounded-lg px-4 py-2 text-sm font-medium text-amber-600 hover:bg-amber-50 transition"
                        >
                            Edit
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title={`Transaction #${paidTransaction.id}`} />

            <div className="py-8">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    {/* Transaction Info */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 mb-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Transaction ID</p>
                                <p className="mt-1 text-sm font-mono font-bold text-gray-900">#{paidTransaction.id}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</p>
                                <p className="mt-1 text-sm font-medium text-gray-900">{paidTransaction.customer.name}</p>
                                {paidTransaction.customer.phone && (
                                    <p className="text-xs text-gray-400">{paidTransaction.customer.phone}</p>
                                )}
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</p>
                                <p className="mt-1 text-sm font-bold text-green-600">+{formatPrice(paidTransaction.amount)} Ks</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Created By</p>
                                <p className="mt-1 text-sm text-gray-900">{paidTransaction.user?.name}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Date</p>
                                <p className="mt-1 text-sm text-gray-900">{formatDate(paidTransaction.created_at)}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Last Updated</p>
                                <p className="mt-1 text-sm text-gray-900">{formatDate(paidTransaction.updated_at)}</p>
                            </div>
                        </div>
                        {paidTransaction.remark && (
                            <div className="mt-4 pt-4 border-t border-gray-100">
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Remark</p>
                                <p className="mt-1 text-sm text-gray-700">{paidTransaction.remark}</p>
                            </div>
                        )}
                    </div>

                    {/* Voucher Image */}
                    {paidTransaction.voucher_image && (
                        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 mb-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Voucher Image</h3>
                            <div className="rounded-lg overflow-hidden bg-gray-50 p-4">
                                <img
                                    src={`/storage/${paidTransaction.voucher_image}`}
                                    alt="Voucher"
                                    className="max-w-full h-auto rounded-lg shadow-sm"
                                    style={{ maxHeight: '400px' }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3">
                        <Link
                            href={route('paid-transactions.index')}
                            className="rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
                        >
                            Back to Transactions
                        </Link>
                        <Link
                            href={route('paid-transactions.edit', paidTransaction.id)}
                            className="rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-amber-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 transition"
                        >
                            Edit Transaction
                        </Link>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
