<?php

namespace App\Filament\Widgets;

use App\Enums\PaymentStatus;
use App\Models\Order;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;
use Filament\Widgets\Concerns\InteractsWithPageFilters;

class OrdersOverview extends BaseWidget
{
    use InteractsWithPageFilters;

    protected static ?int $sort = 1;

    protected function getStats(): array
    {
        $pendingDeposits = Order::where('payment_status', PaymentStatus::DepositPending)->count();
        $depositsWaiting = Order::where('payment_status', PaymentStatus::DepositPending)->sum('deposit_amount');
        $revenue = Order::where('payment_status', PaymentStatus::Paid)->sum('total');
        $revenue = $revenue + Order::where('payment_status', PaymentStatus::DepositPaid)->sum('total');
        $ordersToday = Order::whereDate('created_at', today())->count();

        return [
            Stat::make('Pending Deposits', $pendingDeposits)
                ->description('worth '.number_format($depositsWaiting, 0).' '.config('paymob.currency'))
                ->descriptionIcon('heroicon-m-banknotes')
                ->color($pendingDeposits > 0 ? 'warning' : 'success'),
            Stat::make('Revenue (Paid + Deposit Paid)', number_format($revenue, 0).' '.config('paymob.currency'))
                ->descriptionIcon('heroicon-m-currency-dollar')
                ->color('success'),
            Stat::make('Orders Today', $ordersToday)
                ->descriptionIcon('heroicon-m-shopping-cart')
                ->color('info'),
        ];
    }
}