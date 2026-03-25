import{n as e,o as t,r as n,t as r}from"./app-jeAYlrt6.js";import{t as i}from"./AuthenticatedLayout-Bk3sZ48H.js";var a=r();function o({order:r}){let{flash:o}=t().props,s=e=>Number(e).toLocaleString(`en-US`,{minimumFractionDigits:0}),c=e=>new Date(e).toLocaleDateString(`en-US`,{year:`numeric`,month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`}),l=e=>new Date(e).toLocaleDateString(`en-US`,{year:`numeric`,month:`2-digit`,day:`2-digit`}),u=()=>{try{let e=window.open(``,`_blank`,`width=800,height=600`);if(!e){alert(`Please allow pop-ups to print the voucher`);return}let t=d();e.document.write(`
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Payment Voucher - ${r.order_code}</title>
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
                    ${t}
                </body>
                </html>
            `),e.document.close(),e.onload=function(){setTimeout(()=>{e.focus(),e.print(),e.close()},500)}}catch(e){console.error(`Print error:`,e),alert(`Failed to print voucher. Please try again.`)}},d=()=>{let e=l(new Date);return`
            <div class="voucher-container">
                <div class="header">
                    <h1>PAYMENT VOUCHER</h1>
                    <p>Official Receipt</p>
                </div>
                
                <div class="info-section">
                    <div class="info-row">
                        <span class="info-label">Order Code:</span>
                        <span>${r.order_code}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Date:</span>
                        <span>${l(r.created_at)}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Payment:</span>
                        <span style="font-weight: bold; color: ${r.payment_status===`paid`?`green`:`orange`}">
                            ${r.payment_status.toUpperCase()}
                        </span>
                    </div>
                </div>
                
                <div class="customer-section">
                    <div class="section-title">CUSTOMER INFORMATION</div>
                    <div class="customer-name">${r.customer.name}</div>
                    ${r.customer.phone?`<div class="customer-info">Phone: ${r.customer.phone}</div>`:``}
                    ${r.customer.address?`<div class="customer-info">Address: ${r.customer.address}</div>`:``}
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
                        ${r.transactions.map((e,t)=>`
                            <tr>
                                <td>${e.product?.name||e.product_name}</td>
                                <td class="text-center">${e.quantity} ${e.product?.unit||e.unit||``}</td>
                                <td class="text-right">${s(e.price)} Ks</td>
                                <td class="text-right">${s(e.quantity*e.price)} Ks</td>
                            </tr>
                        `).join(``)}
                        <tr class="total-row">
                            <td colspan="3" class="text-right">TOTAL:</td>
                            <td class="text-right">${s(r.total_amount)} Ks</td>
                        </tr>
                    </tbody>
                </table>
                
                ${r.remark?`
                    <div class="remark-section">
                        <div class="section-title">REMARK</div>
                        <div>${r.remark}</div>
                    </div>
                `:``}
                
                <div class="footer">
                    <div class="footer-row">
                        <div>
                            <div>Processed by: ${r.user.name}</div>
                            <div>Printed: ${e}</div>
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
        `};return(0,a.jsxs)(i,{header:(0,a.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,a.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,a.jsx)(n,{href:route(`orders.index`),className:`rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition`,children:(0,a.jsx)(`svg`,{className:`w-5 h-5`,fill:`none`,viewBox:`0 0 24 24`,strokeWidth:`2`,stroke:`currentColor`,children:(0,a.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18`})})}),(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`h2`,{className:`text-2xl font-bold text-gray-900`,children:`Order Detail`}),(0,a.jsx)(`p`,{className:`mt-1 text-sm text-gray-500`,children:(0,a.jsx)(`span`,{className:`font-mono font-semibold text-blue-600`,children:r.order_code})})]})]}),(0,a.jsxs)(`button`,{onClick:u,className:`inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 print:hidden`,children:[(0,a.jsx)(`svg`,{className:`w-4 h-4`,fill:`none`,viewBox:`0 0 24 24`,strokeWidth:`2`,stroke:`currentColor`,children:(0,a.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M6.72 13.829c-.24.03-.48.062-.72.062a4.5 4.5 0 0 1-4.5-4.5 4.5 4.5 0 0 1 4.5-4.5h15c2.485 0 4.5 2.015 4.5 4.5 0 .24-.022.48-.062.72M19.5 18.75v-5.25M7.5 18.75v-5.25M12 18.75v-5.25M15.75 18.75h-7.5M15.75 13.5h-7.5`})}),`Print Voucher`]})]}),children:[(0,a.jsx)(e,{title:`Order ${r.order_code}`}),(0,a.jsx)(`div`,{className:`py-8`,children:(0,a.jsxs)(`div`,{className:`mx-auto max-w-4xl px-4 sm:px-6 lg:px-8`,children:[o?.success&&(0,a.jsx)(`div`,{className:`mb-6 rounded-xl bg-green-50 p-4 text-sm text-green-700 ring-1 ring-green-200`,children:o.success}),(0,a.jsxs)(`div`,{className:`rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 mb-6`,children:[(0,a.jsxs)(`div`,{className:`grid grid-cols-2 sm:grid-cols-3 gap-6`,children:[(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`p`,{className:`text-xs font-medium text-gray-500 uppercase tracking-wider`,children:`Order Code`}),(0,a.jsx)(`p`,{className:`mt-1 text-sm font-mono font-bold text-gray-900`,children:r.order_code})]}),(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`p`,{className:`text-xs font-medium text-gray-500 uppercase tracking-wider`,children:`Customer`}),(0,a.jsx)(`p`,{className:`mt-1 text-sm font-medium text-gray-900`,children:r.customer?.name||`Walk-in Customer`}),r.customer?.phone&&(0,a.jsx)(`p`,{className:`text-xs text-gray-400`,children:r.customer.phone})]}),(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`p`,{className:`text-xs font-medium text-gray-500 uppercase tracking-wider`,children:`Payment Status`}),(0,a.jsx)(`div`,{className:`mt-1`,children:(0,a.jsx)(`span`,{className:`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${r.payment_status===`paid`?`bg-green-100 text-green-800`:`bg-yellow-100 text-yellow-800`}`,children:r.payment_status})})]}),(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`p`,{className:`text-xs font-medium text-gray-500 uppercase tracking-wider`,children:`Created By`}),(0,a.jsx)(`p`,{className:`mt-1 text-sm text-gray-900`,children:r.user.name})]}),(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`p`,{className:`text-xs font-medium text-gray-500 uppercase tracking-wider`,children:`Created Date`}),(0,a.jsx)(`p`,{className:`mt-1 text-sm text-gray-900`,children:c(r.created_at)})]}),(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`p`,{className:`text-xs font-medium text-gray-500 uppercase tracking-wider`,children:`Total Amount`}),(0,a.jsxs)(`p`,{className:`mt-1 text-lg font-bold text-red-600`,children:[s(r.total_amount),` Ks`]})]})]}),r.remark&&(0,a.jsxs)(`div`,{className:`mt-4 pt-4 border-t border-gray-100`,children:[(0,a.jsx)(`p`,{className:`text-xs font-medium text-gray-500 uppercase tracking-wider`,children:`Remark`}),(0,a.jsx)(`p`,{className:`mt-1 text-sm text-gray-700`,children:r.remark})]})]}),(0,a.jsxs)(`div`,{className:`rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200`,children:[(0,a.jsx)(`h3`,{className:`text-lg font-semibold text-gray-900 mb-4`,children:`Order Items`}),(0,a.jsx)(`div`,{className:`overflow-x-auto`,children:(0,a.jsxs)(`table`,{className:`min-w-full divide-y divide-gray-200`,children:[(0,a.jsx)(`thead`,{className:`bg-gray-50`,children:(0,a.jsxs)(`tr`,{children:[(0,a.jsx)(`th`,{className:`px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500`,children:`Product`}),(0,a.jsx)(`th`,{className:`px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-gray-500`,children:`Quantity`}),(0,a.jsx)(`th`,{className:`px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-gray-500`,children:`Price`}),(0,a.jsx)(`th`,{className:`px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-gray-500`,children:`Subtotal`})]})}),(0,a.jsx)(`tbody`,{className:`divide-y divide-gray-100 bg-white`,children:r.transactions.map((e,t)=>(0,a.jsxs)(`tr`,{className:`hover:bg-gray-50 transition`,children:[(0,a.jsx)(`td`,{className:`px-6 py-4`,children:(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`p`,{className:`text-sm font-medium text-gray-900`,children:e.product?.name||e.product_name}),(0,a.jsx)(`p`,{className:`text-xs text-gray-400`,children:e.product?.product_code||e.product_code})]})}),(0,a.jsxs)(`td`,{className:`px-6 py-4 text-center text-sm text-gray-900`,children:[e.quantity,` `,e.product?.unit||e.unit]}),(0,a.jsxs)(`td`,{className:`px-6 py-4 text-right text-sm text-gray-900`,children:[s(e.price),` Ks`]}),(0,a.jsxs)(`td`,{className:`px-6 py-4 text-right text-sm font-medium text-gray-900`,children:[s(e.quantity*e.price),` Ks`]})]},t))}),(0,a.jsx)(`tfoot`,{children:(0,a.jsxs)(`tr`,{className:`bg-gray-50`,children:[(0,a.jsx)(`td`,{colSpan:4,className:`px-6 py-4 text-right text-sm font-bold text-gray-900 uppercase`,children:`Total`}),(0,a.jsxs)(`td`,{className:`px-6 py-4 text-right text-lg font-bold text-red-600`,children:[s(r.total_amount),` Ks`]})]})})]})})]}),(0,a.jsxs)(`div`,{className:`mt-6 flex items-center justify-between print:hidden`,children:[(0,a.jsx)(n,{href:route(`orders.index`),className:`rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition`,children:`← Back to Orders`}),(0,a.jsxs)(n,{href:route(`pos.index`),className:`inline-flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-red-600`,children:[(0,a.jsx)(`svg`,{className:`w-4 h-4`,fill:`none`,viewBox:`0 0 24 24`,strokeWidth:`2`,stroke:`currentColor`,children:(0,a.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M12 4.5v15m7.5-7.5h-15`})}),`New Order`]})]})]})}),(0,a.jsx)(`div`,{id:`print-voucher`,className:`hidden print:block`,children:(0,a.jsxs)(`div`,{className:`max-w-md mx-auto bg-white p-8`,style:{fontFamily:`monospace`},children:[(0,a.jsxs)(`div`,{className:`text-center mb-6 border-b-2 border-black pb-4`,children:[(0,a.jsx)(`h1`,{className:`text-2xl font-bold`,children:`PAYMENT VOUCHER`}),(0,a.jsx)(`p`,{className:`text-sm text-gray-600 mt-1`,children:`Official Receipt`})]}),(0,a.jsxs)(`div`,{className:`mb-6`,children:[(0,a.jsxs)(`div`,{className:`flex justify-between mb-2`,children:[(0,a.jsx)(`span`,{className:`text-sm`,children:`Order Code:`}),(0,a.jsx)(`span`,{className:`font-bold`,children:r.order_code})]}),(0,a.jsxs)(`div`,{className:`flex justify-between mb-2`,children:[(0,a.jsx)(`span`,{className:`text-sm`,children:`Date:`}),(0,a.jsx)(`span`,{children:l(r.created_at)})]}),(0,a.jsxs)(`div`,{className:`flex justify-between mb-2`,children:[(0,a.jsx)(`span`,{className:`text-sm`,children:`Payment:`}),(0,a.jsx)(`span`,{className:`font-bold ${r.payment_status===`paid`?`text-green-600`:`text-orange-600`}`,children:r.payment_status.toUpperCase()})]})]}),(0,a.jsxs)(`div`,{className:`mb-6`,children:[(0,a.jsx)(`h3`,{className:`font-bold mb-2 text-sm`,children:`CUSTOMER INFORMATION`}),(0,a.jsxs)(`div`,{className:`border border-gray-300 p-3`,children:[(0,a.jsx)(`p`,{className:`font-bold`,children:r.customer.name}),r.customer.phone&&(0,a.jsxs)(`p`,{className:`text-sm`,children:[`Phone: `,r.customer.phone]}),r.customer.address&&(0,a.jsxs)(`p`,{className:`text-sm`,children:[`Address: `,r.customer.address]})]})]}),(0,a.jsxs)(`div`,{className:`mb-6`,children:[(0,a.jsx)(`h3`,{className:`font-bold mb-2 text-sm`,children:`ORDER DETAILS`}),(0,a.jsxs)(`table`,{className:`w-full text-xs`,children:[(0,a.jsx)(`thead`,{children:(0,a.jsxs)(`tr`,{className:`border-b border-black`,children:[(0,a.jsx)(`th`,{className:`text-left py-1`,children:`Item`}),(0,a.jsx)(`th`,{className:`text-center py-1`,children:`Qty`}),(0,a.jsx)(`th`,{className:`text-right py-1`,children:`Price`}),(0,a.jsx)(`th`,{className:`text-right py-1`,children:`Total`})]})}),(0,a.jsx)(`tbody`,{children:r.transactions.map((e,t)=>(0,a.jsxs)(`tr`,{className:`border-b border-gray-300`,children:[(0,a.jsx)(`td`,{className:`py-1`,children:e.product_name}),(0,a.jsx)(`td`,{className:`text-center py-1`,children:e.quantity}),(0,a.jsx)(`td`,{className:`text-right py-1`,children:s(e.price)}),(0,a.jsx)(`td`,{className:`text-right py-1`,children:s(e.quantity*e.price)})]},t))}),(0,a.jsx)(`tfoot`,{children:(0,a.jsxs)(`tr`,{children:[(0,a.jsx)(`td`,{colSpan:3,className:`text-right font-bold py-2 border-t-2 border-black`,children:`TOTAL:`}),(0,a.jsxs)(`td`,{className:`text-right font-bold py-2 border-t-2 border-black`,children:[s(r.total_amount),` Ks`]})]})})]})]}),r.remark&&(0,a.jsxs)(`div`,{className:`mb-6`,children:[(0,a.jsx)(`h3`,{className:`font-bold mb-2 text-sm`,children:`REMARK`}),(0,a.jsx)(`div`,{className:`border border-gray-300 p-3 text-xs`,children:r.remark})]}),(0,a.jsx)(`div`,{className:`mt-8 pt-4 border-t-2 border-black`,children:(0,a.jsxs)(`div`,{className:`flex justify-between text-xs`,children:[(0,a.jsxs)(`div`,{children:[(0,a.jsxs)(`p`,{children:[`Processed by: `,r.user.name]}),(0,a.jsxs)(`p`,{children:[`Printed: `,l(new Date)]})]}),(0,a.jsxs)(`div`,{className:`text-center`,children:[(0,a.jsx)(`p`,{className:`font-bold`,children:`THANK YOU!`}),(0,a.jsx)(`p`,{children:`Please come again`})]})]})}),(0,a.jsxs)(`div`,{className:`mt-6 flex justify-between text-xs`,children:[(0,a.jsxs)(`div`,{className:`text-center`,children:[(0,a.jsx)(`div`,{className:`border-b border-black w-32 mb-1`}),(0,a.jsx)(`p`,{children:`Customer Signature`})]}),(0,a.jsxs)(`div`,{className:`text-center`,children:[(0,a.jsx)(`div`,{className:`border-b border-black w-32 mb-1`}),(0,a.jsx)(`p`,{children:`Authorized Signature`})]})]})]})})]})}export{o as default};