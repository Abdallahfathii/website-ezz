<?php

namespace App\Filament\Widgets;

use App\Models\Order;
use Filament\Widgets\ChartWidget;
use Illuminate\Support\Carbon;

class RevenueChart extends ChartWidget
{
    protected static ?string $heading = 'Revenue — last 14 days';

    protected int|string|array $columnSpan = 'full';

    protected static ?int $sort = 2;

    protected function getData(): array
    {
        $start = Carbon::now()->subDays(13)->startOfDay();

        $rows = Order::query()
            ->where('created_at', '>=', $start)
            ->whereIn('payment_status', ['paid', 'deposit_paid'])
            ->selectRaw('DATE(created_at) as day, SUM(total) as revenue')
            ->groupBy('day')
            ->pluck('revenue', 'day');

        $days = collect(range(0, 13));
        $labels = $days->map(fn ($d) => Carbon::now()->subDays(13 - $d)->format('d M'));

        $values = $days->map(fn ($d) => (float) ($rows[Carbon::now()->subDays(13 - $d)->toDateString()] ?? 0));

        return [
            'datasets' => [
                [
                    'label' => 'Revenue ('.config('paymob.currency').')',
                    'data' => $values,
                    'borderColor' => '#3a6ea5',
                    'backgroundColor' => 'rgba(58, 110, 165, 0.15)',
                    'fill' => true,
                ],
            ],
            'labels' => $labels,
        ];
    }

    protected function getType(): string
    {
        return 'line';
    }
}