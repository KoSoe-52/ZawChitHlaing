<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerController extends Controller
{
    public function index(Request $request)
    {
        $customers = Customer::query()
            ->when($request->search, fn($q, $search) =>
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%")
                  ->orWhere('address', 'like', "%{$search}%")
            )
            ->latest()
            ->get();

        // Calculate outstanding balance for each customer
        $customers->transform(function ($customer) {
            // Sum of credit orders
            $creditOrdersTotal = \App\Models\Order::where('customer_id', $customer->id)
                ->where('payment_status', 'credit')
                ->sum('total_amount');

            // Sum of paid transactions
            $paidTransactionsTotal = \App\Models\PaidTransaction::where('customer_id', $customer->id)
                ->sum('amount');

            // Outstanding balance = credit orders - paid transactions
            $customer->outstanding_balance = max(0, $creditOrdersTotal - $paidTransactionsTotal);

            return $customer;
        });

        // Calculate total outstanding balance
        $totalOutstandingBalance = $customers->sum('outstanding_balance');

        return Inertia::render('Customers/Index', [
            'customers' => $customers,
            'totalOutstandingBalance' => $totalOutstandingBalance,
            'filters' => $request->only('search'),
        ]);
    }

    public function create()
    {
        return Inertia::render('Customers/Form');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:50',
            'address' => 'nullable|string|max:500',
        ]);

        Customer::create($validated);

        return redirect()->route('customers.index')->with('success', 'Customer created successfully.');
    }

    public function edit(Customer $customer)
    {
        return Inertia::render('Customers/Form', [
            'customer' => $customer,
        ]);
    }

    public function update(Request $request, Customer $customer)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:50',
            'address' => 'nullable|string|max:500',
        ]);

        $customer->update($validated);

        return redirect()->route('customers.index')->with('success', 'Customer updated successfully.');
    }

    public function destroy(Customer $customer)
    {
        $customer->delete();

        return redirect()->route('customers.index')->with('success', 'Customer deleted successfully.');
    }
}
