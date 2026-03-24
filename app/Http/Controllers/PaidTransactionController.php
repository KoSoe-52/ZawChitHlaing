<?php

namespace App\Http\Controllers;

use App\Models\PaidTransaction;
use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PaidTransactionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $customers = Customer::orderBy('name')->get(['id', 'name', 'phone']);
        
        $query = PaidTransaction::with(['customer', 'user'])
            ->orderBy('created_at', 'desc');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->whereHas('customer', function ($subQ) use ($search) {
                    $subQ->where('name', 'like', "%{$search}%")
                         ->orWhere('phone', 'like', "%{$search}%");
                })->orWhere('remark', 'like', "%{$search}%");
            });
        }

        if ($request->filled('customer_id')) {
            $query->where('customer_id', $request->customer_id);
        }

        $paidTransactions = $query->paginate(10);

        return Inertia::render('PaidTransactions/Index', [
            'paidTransactions' => $paidTransactions,
            'customers' => $customers,
            'filters' => $request->only('search', 'customer_id'),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $customers = Customer::with(['orders' => function($query) {
            $query->select('id', 'customer_id', 'total_amount', 'payment_status');
        }])->orderBy('name')->get();

        // Calculate credit for each customer
        $customers->each(function($customer) {
            $creditOrders = $customer->orders->where('payment_status', 'credit');
            $totalCredit = $creditOrders->sum('total_amount');
            
            // Get paid transactions for this customer
            $paidTransactions = \App\Models\PaidTransaction::where('customer_id', $customer->id)->sum('amount');
            
            // Calculate remaining credit
            $customer->credit_amount = max(0, $totalCredit - $paidTransactions);
            $customer->formatted_credit = number_format($customer->credit_amount, 0) . ' Ks';
        });

        return Inertia::render('PaidTransactions/Create', [
            'customers' => $customers,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // Calculate outstanding credit for the customer
        $customer = Customer::with(['orders' => function($query) {
            $query->select('id', 'customer_id', 'total_amount', 'payment_status');
        }])->find($request->customer_id);
        
        $creditOrders = $customer->orders->where('payment_status', 'credit');
        $totalCredit = $creditOrders->sum('total_amount');
        $paidTransactions = PaidTransaction::where('customer_id', $request->customer_id)->sum('amount');
        $outstandingCredit = max(0, $totalCredit - $paidTransactions);

        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'amount' => [
                'required',
                'numeric',
                'min:0',
                'max:' . $outstandingCredit,
            ],
            'voucher_image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'remark' => 'nullable|string|max:1000',
        ], [
            'amount.max' => 'Payment amount cannot exceed outstanding credit of ' . number_format($outstandingCredit, 0) . ' Ks',
        ]);

        $voucherImagePath = null;
        if ($request->hasFile('voucher_image')) {
            $voucherImagePath = $request->file('voucher_image')->store('voucher-images', 'public');
        }

        PaidTransaction::create([
            'customer_id' => $validated['customer_id'],
            'amount' => $validated['amount'],
            'voucher_image' => $voucherImagePath,
            'user_id' => $request->user()->id,
            'remark' => $validated['remark'],
        ]);

        return redirect()->route('paid-transactions.index')
            ->with('success', 'Paid transaction created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(PaidTransaction $paidTransaction)
    {
        $paidTransaction->load(['customer', 'user']);

        return Inertia::render('PaidTransactions/Show', [
            'paidTransaction' => $paidTransaction,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(PaidTransaction $paidTransaction)
    {
        $customers = Customer::orderBy('name')->get();

        return Inertia::render('PaidTransactions/Edit', [
            'paidTransaction' => $paidTransaction,
            'customers' => $customers,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, PaidTransaction $paidTransaction)
    {
        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'amount' => 'required|numeric|min:0',
            'voucher_image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'remark' => 'nullable|string|max:1000',
        ]);

        $voucherImagePath = $paidTransaction->voucher_image;
        if ($request->hasFile('voucher_image')) {
            // Delete old image if exists
            if ($paidTransaction->voucher_image) {
                Storage::disk('public')->delete($paidTransaction->voucher_image);
            }
            $voucherImagePath = $request->file('voucher_image')->store('voucher-images', 'public');
        }

        $paidTransaction->update([
            'customer_id' => $validated['customer_id'],
            'amount' => $validated['amount'],
            'voucher_image' => $voucherImagePath,
            'remark' => $validated['remark'],
        ]);

        return redirect()->route('paid-transactions.index')
            ->with('success', 'Paid transaction updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(PaidTransaction $paidTransaction)
    {
        // Delete voucher image if exists
        if ($paidTransaction->voucher_image) {
            Storage::disk('public')->delete($paidTransaction->voucher_image);
        }

        $paidTransaction->delete();

        return redirect()->route('paid-transactions.index')
            ->with('success', 'Paid transaction deleted successfully.');
    }
}
