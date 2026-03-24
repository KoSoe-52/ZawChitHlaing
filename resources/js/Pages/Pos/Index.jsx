import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState, useMemo } from 'react';
import Swal from 'sweetalert2';

export default function Index({ products, customers }) {
    const [productSearch, setProductSearch] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState('');
    const [customerSearch, setCustomerSearch] = useState('');
    const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        customer_id: '',
        remark: '',
        payment_status: 'paid',
        items: [],
    });

    const filteredProducts = useMemo(() => {
        if (!productSearch) return products;
        const s = productSearch.toLowerCase();
        return products.filter(p =>
            p.name.toLowerCase().includes(s) || p.product_code.toLowerCase().includes(s)
        );
    }, [products, productSearch]);

    const filteredCustomers = useMemo(() => {
        if (!customerSearch) return customers;
        const s = customerSearch.toLowerCase();
        return customers.filter(c =>
            c.name.toLowerCase().includes(s) || (c.phone && c.phone.includes(s))
        );
    }, [customers, customerSearch]);

    const addItem = (product) => {
        const existing = data.items.find(item => item.product_id === product.id);
        if (existing) {
            setData('items', data.items.map(item =>
                item.product_id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setData('items', [...data.items, {
                product_id: product.id,
                product_name: product.name,
                product_code: product.product_code,
                unit: product.unit,
                quantity: 1,
                price: Number(product.price),
            }]);
        }
    };

    const updateQuantity = (productId, quantity) => {
        if (quantity < 1) {
            removeItem(productId);
            return;
        }
        setData('items', data.items.map(item =>
            item.product_id === productId ? { ...item, quantity } : item
        ));
    };

    const updatePrice = (productId, price) => {
        setData('items', data.items.map(item =>
            item.product_id === productId ? { ...item, price: Number(price) || 0 } : item
        ));
    };

    const removeItem = (productId) => {
        setData('items', data.items.filter(item => item.product_id !== productId));
    };

    const totalAmount = useMemo(() => {
        return data.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    }, [data.items]);

    const selectCustomer = (customer) => {
        setData('customer_id', customer.id);
        setSelectedCustomer(customer.name + (customer.phone ? ` (${customer.phone})` : ''));
        setShowCustomerDropdown(false);
        setCustomerSearch('');
    };

    const clearCustomer = () => {
        setData('customer_id', '');
        setSelectedCustomer('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (data.items.length === 0) {
            Swal.fire({
                icon: 'warning',
                title: 'No Items',
                text: 'Please add at least one product.',
                confirmButtonColor: '#dc2626',
            });
            return;
        }

        if (!data.customer_id) {
            Swal.fire({
                icon: 'warning',
                title: 'Customer Required',
                text: 'Please select a customer for this order.',
                confirmButtonColor: '#dc2626',
            });
            return;
        }

        const totalAmount = data.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
        const paymentType = data.payment_status === 'paid' ? 'လက်ငင်း' : 'အကြွေး';

        Swal.fire({
            icon: 'question',
            title: 'Order Confirmation',
            html: `
                <div class="text-left">
                    <p class="mb-2"><strong>Payment Type:</strong> ${paymentType}</p>
                    <p class="mb-2"><strong>Total Items:</strong> ${data.items.length}</p>
                    <p class="mb-2"><strong>Total Amount:</strong> ${formatPrice(totalAmount)} Ks</p>
                    <p class="text-sm text-gray-600 mt-3">Are you sure you want to place this order?</p>
                </div>
            `,
            showCancelButton: true,
            confirmButtonColor: '#dc2626',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Yes, Place Order',
            cancelButtonText: 'Cancel',
        }).then((result) => {
            if (result.isConfirmed) {
                post(route('pos.store'));
            }
        });
    };

    const formatPrice = (price) => {
        return Number(price).toLocaleString('en-US', { minimumFractionDigits: 0 });
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Point of Sale</h2>
                        <p className="mt-1 text-sm text-gray-500">Create new orders with multiple items</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" /></svg>
                        {data.items.length} item{data.items.length !== 1 ? 's' : ''} in cart
                    </div>
                </div>
            }
        >
            <Head title="POS" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {errors.items && (
                        <div className="mb-4 rounded-xl bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-200">
                            {errors.items}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Left: Product Selection */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Product Search */}
                                <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-lg font-semibold text-gray-900">Products</h3>
                                        <span className="text-xs text-gray-400">{filteredProducts.length} available</span>
                                    </div>
                                    <div className="relative mb-4">
                                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" /></svg>
                                        <input
                                            type="text"
                                            value={productSearch}
                                            onChange={(e) => setProductSearch(e.target.value)}
                                            placeholder="Search by name or code..."
                                            className="w-full rounded-lg px-3 py-2 border border-gray-500 pl-10 pr-4 text-sm focus:border-red-300 focus:ring-red-200"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-80 overflow-y-auto">
                                        {filteredProducts.map((product) => {
                                            const inCart = data.items.find(i => i.product_id === product.id);
                                            return (
                                                <button
                                                    key={product.id}
                                                    type="button"
                                                    onClick={() => addItem(product)}
                                                    className={`relative text-left rounded-xl p-4 transition-all border-2 ${
                                                        inCart
                                                            ? 'border-red-300 bg-red-50 ring-1 ring-red-200'
                                                            : 'border-gray-100 bg-gray-50 hover:border-gray-300 hover:shadow-sm'
                                                    }`}
                                                >
                                                    {inCart && (
                                                        <span className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                                                            {inCart.quantity}
                                                        </span>
                                                    )}
                                                    <p className="text-xs font-mono text-gray-400">{product.product_code}</p>
                                                    <p className="mt-1 text-sm font-semibold text-gray-900 truncate">{product.name}</p>
                                                    <p className="mt-1 text-sm font-bold text-red-600">{formatPrice(product.price)} Ks</p>
                                                    <p className="text-xs text-gray-400">per {product.unit}</p>
                                                </button>
                                            );
                                        })}
                                        {filteredProducts.length === 0 && (
                                            <div className="col-span-full py-8 text-center text-sm text-gray-400">
                                                No products found
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Cart Items */}
                                <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Cart Items</h3>
                                    {data.items.length === 0 ? (
                                        <div className="py-12 text-center">
                                            <svg className="mx-auto w-12 h-12 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" /></svg>
                                            <p className="mt-3 text-sm text-gray-500">Cart is empty. Click on products to add them.</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            {data.items.map((item, idx) => (
                                                <div key={item.product_id} className="flex items-center gap-4 rounded-xl bg-gray-50 p-4">
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-semibold text-gray-900 truncate">{item.product_name}</p>
                                                        <p className="text-xs text-gray-400">{item.product_code} &middot; {item.unit}</p>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <label className="text-xs text-gray-500">Price</label>
                                                        <input
                                                            type="number"
                                                            min="0"
                                                            step="0.01"
                                                            value={item.price}
                                                            onChange={(e) => updatePrice(item.product_id, e.target.value)}
                                                            className="w-24 rounded-lg px-3 py-2 border border-gray-500 text-sm text-right focus:border-red-300 focus:ring-red-200"
                                                        />
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <button
                                                            type="button"
                                                            onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                                                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-gray-500 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50"
                                                        >
                                                            &minus;
                                                        </button>
                                                        <input
                                                            type="number"
                                                            min="1"
                                                            value={item.quantity}
                                                            onChange={(e) => updateQuantity(item.product_id, parseInt(e.target.value) || 1)}
                                                            className="w-14 rounded-lg px-3 py-2 border border-gray-500 text-center text-sm focus:border-red-300 focus:ring-red-200"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                                                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-gray-500 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                    <div className="w-28 text-right">
                                                        <p className="text-sm font-bold text-gray-900">{formatPrice(item.quantity * item.price)} Ks</p>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeItem(item.product_id)}
                                                        className="flex h-8 w-8 items-center justify-center rounded-lg text-red-400 hover:bg-red-50 hover:text-red-600 transition"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg>
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Right: Order Summary */}
                            <div className="space-y-6">
                                <div className="sticky top-24 space-y-6">
                                    {/* Customer Selection */}
                                    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Customer <span className="text-red-500">*</span></h3>
                                        {selectedCustomer ? (
                                            <div className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2.5">
                                                <span className="text-sm text-gray-700">{selectedCustomer}</span>
                                                <button type="button" onClick={clearCustomer} className="text-xs text-red-500 hover:text-red-700">&times; Remove</button>
                                            </div>
                                        ) : (
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    value={customerSearch}
                                                    onChange={(e) => { setCustomerSearch(e.target.value); setShowCustomerDropdown(true); }}
                                                    onFocus={() => setShowCustomerDropdown(true)}
                                                    placeholder="Search customer..."
                                                    className="w-full rounded-lg px-3 py-2 border border-gray-500 text-sm focus:border-red-300 focus:ring-red-200"
                                                />
                                                {showCustomerDropdown && (
                                                    <div className="absolute top-full left-0 right-0 z-10 mt-1 max-h-40 overflow-y-auto rounded-lg bg-white shadow-lg ring-1 ring-gray-200">
                                                        {filteredCustomers.length === 0 ? (
                                                            <div className="p-3 text-xs text-gray-400">No customers found</div>
                                                        ) : (
                                                            filteredCustomers.map((c) => (
                                                                <button
                                                                    key={c.id}
                                                                    type="button"
                                                                    onClick={() => selectCustomer(c)}
                                                                    className="w-full text-left px-3 py-2.5 text-sm hover:bg-gray-50 border-b border-gray-50 last:border-0"
                                                                >
                                                                    <span className="font-medium text-gray-900">{c.name}</span>
                                                                    {c.phone && <span className="ml-2 text-xs text-gray-400">{c.phone}</span>}
                                                                </button>
                                                            ))
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {/* Remark */}
                                    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Remark</h3>
                                        <textarea
                                            value={data.remark}
                                            onChange={(e) => setData('remark', e.target.value)}
                                            rows={2}
                                            className="w-full rounded-lg px-3 py-2 border border-gray-500 text-sm focus:border-red-300 focus:ring-red-200"
                                            placeholder="Order notes..."
                                        />
                                    </div>

                                    {/* Payment Status */}
                                    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Payment Status</h3>
                                        <div className="grid grid-cols-2 gap-3">
                                            <button
                                                type="button"
                                                onClick={() => setData('payment_status', 'paid')}
                                                className={`rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                                                    data.payment_status === 'paid'
                                                        ? 'bg-green-100 text-green-700 ring-2 ring-green-500'
                                                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                                                }`}
                                            >
                                                <div className="flex items-center justify-center gap-2">
                                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.75V16.5L12 14.25 7.5 16.5V3.75M9 12h3m-3-3h3m-3-3h3M6 20.25h12a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
                                                    </svg>
                                                    Paid
                                                </div>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setData('payment_status', 'credit')}
                                                className={`rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                                                    data.payment_status === 'credit'
                                                        ? 'bg-yellow-100 text-yellow-700 ring-2 ring-yellow-500'
                                                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                                                }`}
                                            >
                                                <div className="flex items-center justify-center gap-2">
                                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                                    </svg>
                                                    Credit
                                                </div>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Order Summary */}
                                    <div className="rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 text-white shadow-sm">
                                        <h3 className="text-sm font-semibold mb-4">Order Summary</h3>
                                        <div className="space-y-2 text-sm">
                                            <div className="flex justify-between text-gray-300">
                                                <span>Items</span>
                                                <span>{data.items.length}</span>
                                            </div>
                                            <div className="flex justify-between text-gray-300">
                                                <span>Total Qty</span>
                                                <span>{data.items.reduce((s, i) => s + i.quantity, 0)}</span>
                                            </div>
                                            <div className="border-t border-gray-700 pt-3 mt-3">
                                                <div className="flex justify-between items-baseline">
                                                    <span className="text-gray-300">Total</span>
                                                    <span className="text-2xl font-bold">{formatPrice(totalAmount)} Ks</span>
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={processing || data.items.length === 0}
                                            className="mt-6 w-full rounded-xl bg-red-500 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {processing ? 'Processing...' : 'Place Order'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
