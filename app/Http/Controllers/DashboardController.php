<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\Order;
use App\Models\Product;
use App\Models\PaidTransaction;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        // Total Products
        $totalProducts = Product::count();

        // Total Orders
        $totalOrders = Order::count();

        // Total Customers
        $totalCustomers = Customer::count();

        // Total Outstanding Credit (orders with payment_status = credit)
        $totalCreditOrders = Order::where('payment_status', 'credit')->sum('total_amount');

        // Total Paid Transactions
        $totalPaidTransactions = PaidTransaction::sum('amount');

        // Net Outstanding Balance (credit orders - paid transactions)
        $netOutstandingBalance = max(0, $totalCreditOrders - $totalPaidTransactions);

        // Today's Orders
        $todayOrders = Order::whereDate('created_at', today())->count();

        // Today's Revenue (paid orders today)
        $todayRevenue = Order::where('payment_status', 'paid')
            ->whereDate('created_at', today())
            ->sum('total_amount');

        // Today's Paid Transactions
        $todayPaidTransactions = PaidTransaction::whereDate('created_at', today())
            ->sum('amount');

        // This Month's Orders
        $thisMonthOrders = Order::whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->count();

        // This Month's Revenue
        $thisMonthRevenue = Order::where('payment_status', 'paid')
            ->whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->sum('total_amount');

        // Customers with Outstanding Balance
        $customersWithBalance = Customer::whereHas('orders', function ($query) {
                $query->where('payment_status', 'credit');
            })
            ->get()
            ->filter(function ($customer) use ($totalPaidTransactions) {
                $creditOrdersTotal = Order::where('customer_id', $customer->id)
                    ->where('payment_status', 'credit')
                    ->sum('total_amount');
                
                $paidTransactionsTotal = PaidTransaction::where('customer_id', $customer->id)
                    ->sum('amount');
                
                return ($creditOrdersTotal - $paidTransactionsTotal) > 0;
            })
            ->count();

        // Recent Orders (last 5)
        $recentOrders = Order::with(['customer:id,name', 'user:id,name'])
            ->latest()
            ->take(5)
            ->get(['id', 'order_code', 'customer_id', 'total_amount', 'payment_status', 'created_at', 'user_id']);

        // Top Customers by Outstanding Balance
        $topCustomersWithBalance = Customer::select('id', 'name')
            ->get()
            ->map(function ($customer) {
                $creditOrdersTotal = Order::where('customer_id', $customer->id)
                    ->where('payment_status', 'credit')
                    ->sum('total_amount');
                
                $paidTransactionsTotal = PaidTransaction::where('customer_id', $customer->id)
                    ->sum('amount');
                
                $customer->outstanding_balance = max(0, $creditOrdersTotal - $paidTransactionsTotal);
                return $customer;
            })
            ->filter(function ($customer) {
                return $customer->outstanding_balance > 0;
            })
            ->sortByDesc('outstanding_balance')
            ->take(5)
            ->values();

        return Inertia::render('Dashboard', [
            'stats' => [
                'totalProducts' => $totalProducts,
                'totalOrders' => $totalOrders,
                'totalCustomers' => $totalCustomers,
                'netOutstandingBalance' => $netOutstandingBalance,
                'totalCreditOrders' => $totalCreditOrders,
                'totalPaidTransactions' => $totalPaidTransactions,
                'todayOrders' => $todayOrders,
                'todayRevenue' => $todayRevenue,
                'todayPaidTransactions' => $todayPaidTransactions,
                'thisMonthOrders' => $thisMonthOrders,
                'thisMonthRevenue' => $thisMonthRevenue,
                'customersWithBalance' => $customersWithBalance,
            ],
            'recentOrders' => $recentOrders,
            'topCustomersWithBalance' => $topCustomersWithBalance,
        ]);
    }
}
