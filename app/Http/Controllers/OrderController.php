<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $customers = \App\Models\Customer::orderBy('name')->get(['id', 'name', 'phone']);
        
        $orders = Order::query()
            ->with(['user:id,name', 'customer:id,name,phone'])
            ->withCount('transactions')
            ->when($request->search, fn($q, $search) =>
                $q->where('order_code', 'like', "%{$search}%")
                  ->orWhereHas('customer', fn($cq) =>
                      $cq->where('name', 'like', "%{$search}%")
                  )
            )
            ->when($request->customer_id, fn($q, $customerId) =>
                $q->where('customer_id', $customerId)
            )
            ->when($request->payment_status, fn($q, $status) =>
                $q->where('payment_status', $status)
            )
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Orders/Index', [
            'orders' => $orders,
            'customers' => $customers,
            'filters' => $request->only('search', 'customer_id', 'payment_status'),
        ]);
    }

    public function show(Order $order)
    {
        $order->load([
            'user:id,name',
            'customer:id,name,phone,address',
            'transactions.product:id,name,product_code,unit',
        ]);

        return Inertia::render('Orders/Show', [
            'order' => $order,
        ]);
    }

    public function destroy(Order $order)
    {
        $order->delete();

        return redirect()->route('orders.index')->with('success', 'Order deleted successfully.');
    }
}
