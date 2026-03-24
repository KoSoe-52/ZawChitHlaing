import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Form({ product }) {
    const isEdit = !!product;

    const { data, setData, post, put, processing, errors } = useForm({
        name: product?.name || '',
        price: product?.price || '',
        product_code: product?.product_code || '',
        unit: product?.unit || 'pcs',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEdit) {
            put(route('products.update', product.id));
        } else {
            post(route('products.store'));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link href={route('products.index')} className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" /></svg>
                    </Link>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">{isEdit ? 'Edit Product' : 'New Product'}</h2>
                        <p className="mt-1 text-sm text-gray-500">{isEdit ? 'Update product information' : 'Add a new product to your catalog'}</p>
                    </div>
                </div>
            }
        >
            <Head title={isEdit ? 'Edit Product' : 'New Product'} />

            <div className="py-8">
                <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
                    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Product Code <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    value={data.product_code}
                                    onChange={(e) => setData('product_code', e.target.value)}
                                    className="w-full rounded-lg px-3 py-2 border border-gray-500 text-sm font-mono focus:border-red-300 focus:ring-red-200"
                                    placeholder="e.g. PRD-001"
                                />
                                {errors.product_code && <p className="mt-1 text-xs text-red-600">{errors.product_code}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Name <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full rounded-lg px-3 py-2 border border-gray-500 text-sm focus:border-red-300 focus:ring-red-200"
                                    placeholder="Product name"
                                />
                                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Price <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <input
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={data.price}
                                            onChange={(e) => setData('price', e.target.value)}
                                            className="w-full rounded-lg px-3 py-2 border border-gray-500 pr-10 text-sm focus:border-red-300 focus:ring-red-200"
                                            placeholder="0"
                                        />
                                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">Ks</span>
                                    </div>
                                    {errors.price && <p className="mt-1 text-xs text-red-600">{errors.price}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Unit <span className="text-red-500">*</span></label>
                                    <select
                                        value={data.unit}
                                        onChange={(e) => setData('unit', e.target.value)}
                                        className="w-full rounded-lg px-3 py-2 border border-gray-500 text-sm focus:border-red-300 focus:ring-red-200"
                                    >
                                        <option value="pcs">Pieces (pcs)</option>
                                        <option value="kg">Kilogram (kg)</option>
                                        <option value="ltr">Liter (ltr)</option>
                                        <option value="box">Box</option>
                                        <option value="pack">Pack</option>
                                        <option value="set">Set</option>
                                        <option value="bottle">Bottle</option>
                                        <option value="bag">Bag</option>
                                    </select>
                                    {errors.unit && <p className="mt-1 text-xs text-red-600">{errors.unit}</p>}
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex items-center justify-end gap-3">
                            <Link
                                href={route('products.index')}
                                className="rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center rounded-lg bg-red-500 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-red-600 disabled:opacity-50"
                            >
                                {processing ? 'Saving...' : (isEdit ? 'Update Product' : 'Create Product')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
