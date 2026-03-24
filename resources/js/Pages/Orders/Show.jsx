import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Show({ order }) {
    const { flash } = usePage().props;

    const formatPrice = (price) => {
        return Number(price).toLocaleString('en-US', { minimumFractionDigits: 0 });
    };

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
        });
    };

    const formatDateForPrint = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            year: 'numeric', month: '2-digit', day: '2-digit',
        });
    };

    const handlePrint = () => {
        try {
            // Create a new window for printing
            const printWindow = window.open('', '_blank', 'width=800,height=600');
            
            if (!printWindow) {
                alert('Please allow pop-ups to print the voucher');
                return;
            }
            
            // Generate voucher HTML content
            const voucherHTML = generateVoucherHTML();
            
            // Write the complete HTML document
            printWindow.document.write(`
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Payment Voucher - ${order.order_code}</title>
                    <style>
                        * {
                            margin: 0;
                            padding: 0;
                            box-sizing: border-box;
                        }
                        
                        body {
                            font-family: 'Courier New', monospace;
                            background: white;
                            color: black;
                            line-height: 1.4;
                        }
                        
                        .voucher-container {
                            max-width: 384px;
                            margin: 0 auto;
                            padding: 20px;
                            background: white;
                        }
                        
                        .header {
                            text-align: center;
                            margin-bottom: 20px;
                            padding-bottom: 15px;
                            border-bottom: 2px solid black;
                        }
                        
                        .header h1 {
                            font-size: 20px;
                            font-weight: bold;
                            margin-bottom: 5px;
                        }
                        
                        .header p {
                            font-size: 12px;
                            color: #666;
                        }
                        
                        .info-section {
                            margin-bottom: 20px;
                        }
                        
                        .info-row {
                            display: flex;
                            justify-content: space-between;
                            margin-bottom: 5px;
                            font-size: 12px;
                        }
                        
                        .info-label {
                            font-weight: bold;
                        }
                        
                        .customer-section {
                            margin-bottom: 20px;
                            padding: 10px;
                            border: 1px solid #ccc;
                        }
                        
                        .section-title {
                            font-weight: bold;
                            margin-bottom: 8px;
                            font-size: 12px;
                        }
                        
                        .customer-name {
                            font-weight: bold;
                            margin-bottom: 3px;
                        }
                        
                        .customer-info {
                            font-size: 11px;
                            margin-bottom: 2px;
                        }
                        
                        .items-table {
                            width: 100%;
                            margin-bottom: 20px;
                            font-size: 11px;
                            border-collapse: collapse;
                        }
                        
                        .items-table th {
                            text-align: left;
                            padding: 5px 0;
                            border-bottom: 1px solid black;
                            font-weight: bold;
                        }
                        
                        .items-table td {
                            padding: 3px 0;
                            border-bottom: 1px solid #ddd;
                        }
                        
                        .items-table .text-right {
                            text-align: right;
                        }
                        
                        .items-table .text-center {
                            text-align: center;
                        }
                        
                        .total-row {
                            font-weight: bold;
                            border-top: 2px solid black !important;
                        }
                        
                        .remark-section {
                            margin-bottom: 20px;
                            padding: 8px;
                            background: #f9f9f9;
                            border: 1px solid #ddd;
                            font-size: 11px;
                        }
                        
                        .footer {
                            margin-top: 20px;
                            padding-top: 15px;
                            border-top: 2px solid black;
                            font-size: 10px;
                        }
                        
                        .footer-row {
                            display: flex;
                            justify-content: space-between;
                            margin-bottom: 10px;
                        }
                        
                        .thank-you {
                            text-align: center;
                            font-weight: bold;
                            margin-bottom: 10px;
                        }
                        
                        .signatures {
                            display: flex;
                            justify-content: space-between;
                            margin-top: 20px;
                            font-size: 10px;
                        }
                        
                        .signature-box {
                            text-align: center;
                            width: 45%;
                        }
                        
                        .signature-line {
                            border-bottom: 1px solid black;
                            margin-bottom: 5px;
                            height: 20px;
                        }
                        
                        @media print {
                            body {
                                margin: 0;
                                padding: 10px;
                            }
                            
                            .voucher-container {
                                margin: 0;
                                padding: 15px;
                                max-width: 100%;
                            }
                            
                            .header h1 {
                                font-size: 18px;
                            }
                            
                            .items-table {
                                font-size: 10px;
                            }
                            
                            .no-print {
                                display: none !important;
                            }
                        }
                    </style>
                </head>
                <body>
                    ${voucherHTML}
                </body>
                </html>
            `);
            
            printWindow.document.close();
            
            // Wait for content to load, then print
            printWindow.onload = function() {
                setTimeout(() => {
                    printWindow.focus();
                    printWindow.print();
                    printWindow.close();
                }, 500);
            };
            
        } catch (error) {
            console.error('Print error:', error);
            alert('Failed to print voucher. Please try again.');
        }
    };
    
    const generateVoucherHTML = () => {
        const currentDate = formatDateForPrint(new Date());
        
        return `
            <div class="voucher-container">
                <div class="header">
                    <h1>PAYMENT VOUCHER</h1>
                    <p>Official Receipt</p>
                </div>
                
                <div class="info-section">
                    <div class="info-row">
                        <span class="info-label">Order Code:</span>
                        <span>${order.order_code}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Date:</span>
                        <span>${formatDateForPrint(order.created_at)}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Payment:</span>
                        <span style="font-weight: bold; color: ${order.payment_status === 'paid' ? 'green' : 'orange'}">
                            ${order.payment_status.toUpperCase()}
                        </span>
                    </div>
                </div>
                
                <div class="customer-section">
                    <div class="section-title">CUSTOMER INFORMATION</div>
                    <div class="customer-name">${order.customer.name}</div>
                    ${order.customer.phone ? `<div class="customer-info">Phone: ${order.customer.phone}</div>` : ''}
                    ${order.customer.address ? `<div class="customer-info">Address: ${order.customer.address}</div>` : ''}
                </div>
                
                <div class="section-title">ORDER DETAILS</div>
                <table class="items-table">
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th class="text-center">Qty</th>
                            <th class="text-right">Price</th>
                            <th class="text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${order.transactions.map((item, index) => `
                            <tr>
                                <td>${item.product?.name || item.product_name}</td>
                                <td class="text-center">${item.quantity} ${item.product?.unit || item.unit || ''}</td>
                                <td class="text-right">${formatPrice(item.price)} Ks</td>
                                <td class="text-right">${formatPrice(item.quantity * item.price)} Ks</td>
                            </tr>
                        `).join('')}
                        <tr class="total-row">
                            <td colspan="3" class="text-right">TOTAL:</td>
                            <td class="text-right">${formatPrice(order.total_amount)} Ks</td>
                        </tr>
                    </tbody>
                </table>
                
                ${order.remark ? `
                    <div class="remark-section">
                        <div class="section-title">REMARK</div>
                        <div>${order.remark}</div>
                    </div>
                ` : ''}
                
                <div class="footer">
                    <div class="footer-row">
                        <div>
                            <div>Processed by: ${order.user.name}</div>
                            <div>Printed: ${currentDate}</div>
                        </div>
                        <div class="thank-you">
                            <div>THANK YOU!</div>
                            <div>Please come again</div>
                        </div>
                    </div>
                </div>
                
                <div class="signatures">
                    <div class="signature-box">
                        <div class="signature-line"></div>
                        <div>Customer Signature</div>
                    </div>
                    <div class="signature-box">
                        <div class="signature-line"></div>
                        <div>Authorized Signature</div>
                    </div>
                </div>
            </div>
        `;
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href={route('orders.index')} className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" /></svg>
                        </Link>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">Order Detail</h2>
                            <p className="mt-1 text-sm text-gray-500">
                                <span className="font-mono font-semibold text-blue-600">{order.order_code}</span>
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={handlePrint}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 print:hidden"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.062a4.5 4.5 0 0 1-4.5-4.5 4.5 4.5 0 0 1 4.5-4.5h15c2.485 0 4.5 2.015 4.5 4.5 0 .24-.022.48-.062.72M19.5 18.75v-5.25M7.5 18.75v-5.25M12 18.75v-5.25M15.75 18.75h-7.5M15.75 13.5h-7.5" />
                        </svg>
                        Print Voucher
                    </button>
                </div>
            }
        >
            <Head title={`Order ${order.order_code}`} />

            <div className="py-8">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    {flash?.success && (
                        <div className="mb-6 rounded-xl bg-green-50 p-4 text-sm text-green-700 ring-1 ring-green-200">
                            {flash.success}
                        </div>
                    )}

                    {/* Order Info */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 mb-6">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Order Code</p>
                                <p className="mt-1 text-sm font-mono font-bold text-gray-900">{order.order_code}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</p>
                                <p className="mt-1 text-sm font-medium text-gray-900">{order.customer?.name || 'Walk-in Customer'}</p>
                                {order.customer?.phone && (
                                    <p className="text-xs text-gray-400">{order.customer.phone}</p>
                                )}
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Payment Status</p>
                                <div className="mt-1">
                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                        order.payment_status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {order.payment_status}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Created By</p>
                                <p className="mt-1 text-sm text-gray-900">{order.user.name}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Created Date</p>
                                <p className="mt-1 text-sm text-gray-900">{formatDate(order.created_at)}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Amount</p>
                                <p className="mt-1 text-lg font-bold text-red-600">{formatPrice(order.total_amount)} Ks</p>
                            </div>
                        </div>
                        {order.remark && (
                            <div className="mt-4 pt-4 border-t border-gray-100">
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Remark</p>
                                <p className="mt-1 text-sm text-gray-700">{order.remark}</p>
                            </div>
                        )}
                    </div>

                    {/* Order Items */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h3>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Product</th>
                                        <th className="px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">Quantity</th>
                                        <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">Price</th>
                                        <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">Subtotal</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {order.transactions.map((item, index) => (
                                        <tr key={index} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900">{item.product?.name || item.product_name}</p>
                                                    <p className="text-xs text-gray-400">{item.product?.product_code || item.product_code}</p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center text-sm text-gray-900">{item.quantity} {item.product?.unit || item.unit}</td>
                                            <td className="px-6 py-4 text-right text-sm text-gray-900">{formatPrice(item.price)} Ks</td>
                                            <td className="px-6 py-4 text-right text-sm font-medium text-gray-900">{formatPrice(item.quantity * item.price)} Ks</td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot>
                                    <tr className="bg-gray-50">
                                        <td colSpan={4} className="px-6 py-4 text-right text-sm font-bold text-gray-900 uppercase">Total</td>
                                        <td className="px-6 py-4 text-right text-lg font-bold text-red-600">{formatPrice(order.total_amount)} Ks</td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 flex items-center justify-between print:hidden">
                        <Link
                            href={route('orders.index')}
                            className="rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
                        >
                            &larr; Back to Orders
                        </Link>
                        <Link
                            href={route('pos.index')}
                            className="inline-flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-red-600"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                            New Order
                        </Link>
                    </div>
                </div>
            </div>

            {/* Print Voucher - Hidden on screen, visible on print */}
            <div id="print-voucher" className="hidden print:block">
                <div className="max-w-md mx-auto bg-white p-8" style={{ fontFamily: 'monospace' }}>
                    {/* Header */}
                    <div className="text-center mb-6 border-b-2 border-black pb-4">
                        <h1 className="text-2xl font-bold">PAYMENT VOUCHER</h1>
                        <p className="text-sm text-gray-600 mt-1">Official Receipt</p>
                    </div>

                    {/* Order Info */}
                    <div className="mb-6">
                        <div className="flex justify-between mb-2">
                            <span className="text-sm">Order Code:</span>
                            <span className="font-bold">{order.order_code}</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span className="text-sm">Date:</span>
                            <span>{formatDateForPrint(order.created_at)}</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span className="text-sm">Payment:</span>
                            <span className={`font-bold ${order.payment_status === 'paid' ? 'text-green-600' : 'text-orange-600'}`}>
                                {order.payment_status.toUpperCase()}
                            </span>
                        </div>
                    </div>

                    {/* Customer Info */}
                    <div className="mb-6">
                        <h3 className="font-bold mb-2 text-sm">CUSTOMER INFORMATION</h3>
                        <div className="border border-gray-300 p-3">
                            <p className="font-bold">{order.customer.name}</p>
                            {order.customer.phone && <p className="text-sm">Phone: {order.customer.phone}</p>}
                            {order.customer.address && <p className="text-sm">Address: {order.customer.address}</p>}
                        </div>
                    </div>

                    {/* Items Table */}
                    <div className="mb-6">
                        <h3 className="font-bold mb-2 text-sm">ORDER DETAILS</h3>
                        <table className="w-full text-xs">
                            <thead>
                                <tr className="border-b border-black">
                                    <th className="text-left py-1">Item</th>
                                    <th className="text-center py-1">Qty</th>
                                    <th className="text-right py-1">Price</th>
                                    <th className="text-right py-1">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {order.transactions.map((item, index) => (
                                    <tr key={index} className="border-b border-gray-300">
                                        <td className="py-1">{item.product_name}</td>
                                        <td className="text-center py-1">{item.quantity}</td>
                                        <td className="text-right py-1">{formatPrice(item.price)}</td>
                                        <td className="text-right py-1">{formatPrice(item.quantity * item.price)}</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td colSpan={3} className="text-right font-bold py-2 border-t-2 border-black">TOTAL:</td>
                                    <td className="text-right font-bold py-2 border-t-2 border-black">{formatPrice(order.total_amount)} Ks</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    {/* Remark */}
                    {order.remark && (
                        <div className="mb-6">
                            <h3 className="font-bold mb-2 text-sm">REMARK</h3>
                            <div className="border border-gray-300 p-3 text-xs">
                                {order.remark}
                            </div>
                        </div>
                    )}

                    {/* Footer */}
                    <div className="mt-8 pt-4 border-t-2 border-black">
                        <div className="flex justify-between text-xs">
                            <div>
                                <p>Processed by: {order.user.name}</p>
                                <p>Printed: {formatDateForPrint(new Date())}</p>
                            </div>
                            <div className="text-center">
                                <p className="font-bold">THANK YOU!</p>
                                <p>Please come again</p>
                            </div>
                        </div>
                    </div>

                    {/* Signature Area */}
                    <div className="mt-6 flex justify-between text-xs">
                        <div className="text-center">
                            <div className="border-b border-black w-32 mb-1"></div>
                            <p>Customer Signature</p>
                        </div>
                        <div className="text-center">
                            <div className="border-b border-black w-32 mb-1"></div>
                            <p>Authorized Signature</p>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
