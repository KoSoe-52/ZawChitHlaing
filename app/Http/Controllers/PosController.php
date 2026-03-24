<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\Order;
use App\Models\Product;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class PosController extends Controller
{
    public function index(Request $request)
    {
        $products = Product::select('id', 'name', 'price', 'product_code', 'unit')
            ->when($request->product_search, fn($q, $search) =>
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('product_code', 'like', "%{$search}%")
            )
            ->orderBy('name')
            ->get();

        $customers = Customer::select('id', 'name', 'phone')
            ->orderBy('name')
            ->get();

        return Inertia::render('Pos/Index', [
            'products' => $products,
            'customers' => $customers,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'remark' => 'nullable|string|max:1000',
            'payment_status' => 'required|in:paid,credit',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.price' => 'required|numeric|min:0',
        ]);

        $order = DB::transaction(function () use ($validated, $request) {
            $totalAmount = collect($validated['items'])->sum(fn($item) =>
                $item['quantity'] * $item['price']
            );

            $order = Order::create([
                'user_id' => $request->user()->id,
                'customer_id' => $validated['customer_id'],
                'order_code' => Order::generateOrderCode(),
                'remark' => $validated['remark'] ?? null,
                'payment_status' => $validated['payment_status'],
                'total_amount' => $totalAmount,
            ]);

            $transactions = collect($validated['items'])->map(fn($item) => [
                'order_id' => $order->id,
                'product_id' => $item['product_id'],
                'customer_id' => $validated['customer_id'],
                'quantity' => $item['quantity'],
                'price' => $item['price'],
                'subtotal' => $item['quantity'] * $item['price'],
                'user_id' => $request->user()->id,
                'created_at' => now(),
                'updated_at' => now(),
            ])->toArray();

            Transaction::insert($transactions);

            return $order;
        });

        return redirect()->route('orders.show', $order->id)->with('success', 'Order created successfully.');
    }
}
