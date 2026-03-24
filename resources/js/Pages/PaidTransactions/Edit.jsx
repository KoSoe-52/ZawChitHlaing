import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ paidTransaction, customers }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        customer_id: paidTransaction.customer_id,
        amount: paidTransaction.amount,
        voucher_image: null,
        remark: paidTransaction.remark || '',
        _method: 'PUT',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('paid-transactions.update', paidTransaction.id));
    };

    const handleFileChange = (e) => {
        setData('voucher_image', e.target.files[0]);
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link href={route('paid-transactions.index')} className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" /></svg>
                    </Link>
                    <h2 className="text-2xl font-bold text-gray-900">Edit Paid Transaction</h2>
                </div>
            }
        >
            <Head title="Edit Paid Transaction" />

            <div className="py-8">
                <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
                    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
                        <div className="space-y-6">
                            {/* Customer */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Customer</label>
                                <input
                                    type="text"
                                    value={customers.find(c => c.id === paidTransaction.customer_id)?.name + (customers.find(c => c.id === paidTransaction.customer_id)?.phone ? ` (${customers.find(c => c.id === paidTransaction.customer_id).phone})` : '')}
                                    readOnly
                                    className="w-full rounded-lg px-3 py-2 border border-gray-300 bg-gray-50 text-sm text-gray-600 cursor-not-allowed"
                                />
                                <p className="mt-1 text-xs text-gray-400">Customer cannot be changed after transaction creation</p>
                            </div>

                            {/* Amount */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Amount <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.amount}
                                        onChange={(e) => setData('amount', e.target.value)}
                                        className="w-full rounded-lg px-3 py-2 border border-gray-500 pr-12 text-sm focus:border-red-300 focus:ring-red-200"
                                        placeholder="0"
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">Ks</span>
                                </div>
                                {errors.amount && <p className="mt-1 text-xs text-red-600">{errors.amount}</p>}
                            </div>

                            {/* Voucher Image */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Voucher Image (Optional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="w-full rounded-lg px-3 py-2 border border-gray-500 text-sm focus:border-red-300 focus:ring-red-200"
                                />
                                {errors.voucher_image && <p className="mt-1 text-xs text-red-600">{errors.voucher_image}</p>}
                                <p className="mt-1 text-xs text-gray-400">Accepted formats: JPEG, PNG, JPG, GIF (Max: 2MB)</p>
                                {paidTransaction.voucher_image && (
                                    <div className="mt-2">
                                        <p className="text-xs text-gray-500 mb-1">Current image:</p>
                                        <img
                                            src={`/storage/${paidTransaction.voucher_image}`}
                                            alt="Current voucher"
                                            className="h-20 w-20 object-cover rounded-lg border border-gray-200"
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Remark */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Remark</label>
                                <textarea
                                    value={data.remark}
                                    onChange={(e) => setData('remark', e.target.value)}
                                    rows={3}
                                    className="w-full rounded-lg px-3 py-2 border border-gray-500 text-sm focus:border-red-300 focus:ring-red-200"
                                    placeholder="Add any notes about this transaction..."
                                />
                                {errors.remark && <p className="mt-1 text-xs text-red-600">{errors.remark}</p>}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-8 flex items-center justify-end gap-3">
                            <Link
                                href={route('paid-transactions.show', paidTransaction.id)}
                                className="rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-amber-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
                            >
                                {processing ? 'Updating...' : 'Update Transaction'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
