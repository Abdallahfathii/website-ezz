<?php

namespace App\Filament\Resources;

use App\Enums\PaymentStatus;
use App\Filament\Resources\OrderResource\Pages\ListOrders;
use App\Filament\Resources\OrderResource\Pages\ViewOrder;
use App\Filament\Resources\OrderResource\RelationManagers\OrderItemsRelationManager;
use App\Models\Order;
use App\Services\OrderService;
use Filament\Forms\Form;
use Filament\Notifications\Notification;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\DB;

class OrderResource extends Resource
{
    protected static ?string $model = Order::class;

    protected static ?string $navigationIcon = 'heroicon-o-shopping-cart';

    protected static ?string $navigationGroup = 'Sales';

    protected static ?int $navigationSort = 1;

    public static function getNavigationBadge(): ?string
    {
        $count = Order::where('payment_status', PaymentStatus::DepositPending)->count();

        return $count > 0 ? (string) $count : null;
    }

    public static function form(Form $form): Form
    {
        return $form->schema([]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->columns([
                Tables\Columns\TextColumn::make('id')
                    ->label('Order #')
                    ->sortable(),
                Tables\Columns\TextColumn::make('created_at')
                    ->dateTime('d M Y, H:i')
                    ->sortable(),
                Tables\Columns\TextColumn::make('items_count')
                    ->label('Items')
                    ->counts('items')
                    ->badge(),
                Tables\Columns\TextColumn::make('total')
                    ->money(fn () => config('paymob.currency'))
                    ->sortable(),
                Tables\Columns\TextColumn::make('payment_method')
                    ->badge()
                    ->formatStateUsing(fn ($state) => $state->label()),
                Tables\Columns\TextColumn::make('payment_status')
                    ->badge()
                    ->formatStateUsing(fn ($state) => $state->label())
                    ->color(fn ($state) => match ($state) {
                        PaymentStatus::Paid => 'success',
                        PaymentStatus::DepositPaid => 'info',
                        PaymentStatus::DepositPending => 'warning',
                        PaymentStatus::Failed => 'danger',
                        default => 'gray',
                    }),
                Tables\Columns\TextColumn::make('deposit_amount')
                    ->money(fn () => config('paymob.currency'))
                    ->placeholder('—'),
                Tables\Columns\TextColumn::make('whatsapp_number')
                    ->copyable()
                    ->toggleable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('payment_status')
                    ->options(PaymentStatus::class)
                    ->query(fn (Builder $query, array $data) => $query->when(
                        $data['value'] ?? null,
                        fn (Builder $q, $value) => $q->where('payment_status', $value),
                    )),
                Tables\Filters\TernaryFilter::make('has_deposit')
                    ->label('Cash deposit orders')
                    ->queries(
                        true: fn (Builder $query) => $query->where('payment_method', 'cash_deposit'),
                        false: fn (Builder $query) => $query->where('payment_method', 'card'),
                        blank: fn (Builder $query) => $query,
                    ),
                Tables\Filters\SelectFilter::make('created_at')
                    ->label('Period')
                    ->options([
                        'today' => 'Today',
                        '7d' => 'Last 7 days',
                        '30d' => 'Last 30 days',
                    ])
                    ->query(function (Builder $query, array $data): Builder {
                        return match ($data['value'] ?? null) {
                            'today' => $query->whereDate('created_at', today()),
                            '7d' => $query->where('created_at', '>=', now()->subDays(7)),
                            '30d' => $query->where('created_at', '>=', now()->subDays(30)),
                            default => $query,
                        };
                    }),
            ])
            ->actions([
                Tables\Actions\Action::make('confirmDeposit')
                    ->label('Confirm Deposit Received')
                    ->icon('heroicon-m-banknotes')
                    ->color('success')
                    ->requiresConfirmation()
                    ->modalHeading('Confirm deposit received?')
                    ->modalDescription(fn (Order $record) => "Confirm that the EGP {$record->deposit_amount} deposit for order #{$record->id} has been received.")
                    ->visible(fn (Order $record) => $record->payment_status === PaymentStatus::DepositPending)
                    ->action(function (Order $record) {
                        try {
                            app(OrderService::class)->confirmDeposit($record);
                            Notification::make()->title('Deposit confirmed')->success()->send();
                        } catch (\RuntimeException $e) {
                            Notification::make()->title($e->getMessage())->danger()->send();
                        }
                    }),
                Tables\Actions\ViewAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\BulkAction::make('confirmDepositsBulk')
                        ->label('Confirm Deposits')
                        ->icon('heroicon-m-banknotes')
                        ->requiresConfirmation()
                        ->deselectRecordsAfterCompletion()
                        ->action(function ($records) {
                            $service = app(OrderService::class);
                            DB::transaction(fn () => $records->each(
                                fn (Order $rec) => $rec->payment_status === PaymentStatus::DepositPending && $service->confirmDeposit($rec),
                            ));
                            Notification::make()->title('Deposits confirmed')->success()->send();
                        }),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            OrderItemsRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => ListOrders::route('/'),
            'view' => ViewOrder::route('/{record}'),
        ];
    }
}