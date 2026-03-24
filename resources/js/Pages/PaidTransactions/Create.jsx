import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useMemo, useState } from 'react';

export default function Create({ customers }) {
    const [showCreditInfo, setShowCreditInfo] = useState(false);
    
    const { data, setData, post, processing, errors, reset } = useForm({
        customer_id: '',
        amount: '',
        voucher_image: null,
        remark: '',
    });

    const selectedCustomer = useMemo(() => {
        return customers.find(c => c.id === parseInt(data.customer_id));
    }, [data.customer_id, customers]);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('paid-transactions.store'), {
            onSuccess: () => reset(),
        });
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
                    <h2 className="text-2xl font-bold text-gray-900">Add Paid Transaction</h2>
                </div>
            }
        >
            <Head title="Add Paid Transaction" />

            <div className="py-8">
                <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
                    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
                        <div className="space-y-6">
                            {/* Customer */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Customer <span className="text-red-500">*</span></label>
                                <select
                                    value={data.customer_id}
                                    onChange={(e) => {
                                        setData('customer_id', e.target.value);
                                        setShowCreditInfo(e.target.value !== '');
                                    }}
                                    className="w-full rounded-lg px-3 py-2 border border-gray-500 text-sm focus:border-red-300 focus:ring-red-200"
                                >
                                    <option value="">Select a customer</option>
                                    {customers.map((customer) => (
                                        <option key={customer.id} value={customer.id}>
                                            {customer.name} {customer.phone ? `(${customer.phone})` : ''}
                                        </option>
                                    ))}
                                </select>
                                {errors.customer_id && <p className="mt-1 text-xs text-red-600">{errors.customer_id}</p>}
                                
                                {/* Credit Information */}
                                {showCreditInfo && selectedCustomer && (
                                    <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <svg className="w-4 h-4 text-amber-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                                </svg>
                                                <span className="text-sm font-medium text-amber-800">Outstanding Credit</span>
                                            </div>
                                            <span className="text-sm font-bold text-amber-900">
                                                {selectedCustomer.formatted_credit}
                                            </span>
                                        </div>
                                        {selectedCustomer.credit_amount > 0 && (
                                            <p className="text-xs text-amber-600 mt-1">
                                                This customer has outstanding credit from previous orders
                                            </p>
                                        )}
                                        {selectedCustomer.credit_amount === 0 && (
                                            <p className="text-xs text-green-600 mt-1">
                                                No outstanding credit for this customer
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Amount */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Amount <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        max={selectedCustomer?.credit_amount || ''}
                                        value={data.amount}
                                        onChange={(e) => {
                                            const value = parseFloat(e.target.value);
                                            const maxValue = selectedCustomer?.credit_amount || 0;
                                            
                                            if (value > maxValue) {
                                                setData('amount', maxValue.toString());
                                            } else {
                                                setData('amount', e.target.value);
                                            }
                                        }}
                                        className={`w-full rounded-lg px-3 py-2 pr-12 text-sm border-2 focus:border-red-400 focus:ring-red-200 ${
                                            data.amount && selectedCustomer && parseFloat(data.amount) > selectedCustomer.credit_amount
                                                ? 'border-red-500 bg-red-50'
                                                : 'border-gray-300'
                                        }`}
                                        placeholder="0"
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">Ks</span>
                                </div>
                                {errors.amount && <p className="mt-1 text-xs text-red-600">{errors.amount}</p>}
                                
                                {/* Real-time validation warning */}
                                {data.amount && selectedCustomer && parseFloat(data.amount) > selectedCustomer.credit_amount && (
                                    <div className="mt-1 p-2 bg-red-50 border border-red-200 rounded">
                                        <p className="text-xs text-red-600">
                                            ⚠️ Amount exceeds outstanding credit of {selectedCustomer.formatted_credit}
                                        </p>
                                    </div>
                                )}
                                
                                {/* Suggestion for outstanding credit */}
                                {showCreditInfo && selectedCustomer && selectedCustomer.credit_amount > 0 && (
                                    <div className="mt-2">
                                        <button
                                            type="button"
                                            onClick={() => setData('amount', selectedCustomer.credit_amount.toString())}
                                            className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                                        >
                                            💡 Suggest full payment ({selectedCustomer.formatted_credit})
                                        </button>
                                    </div>
                                )}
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
                                href={route('paid-transactions.index')}
                                className="rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
                            >
                                {processing ? 'Creating...' : 'Create Transaction'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
