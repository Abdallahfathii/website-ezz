<?php

namespace App\Enums;

enum PaymentMethod: string
{
    case Card = 'card';
    case CashDeposit = 'cash_deposit';

    public function label(): string
    {
        return match ($this) {
            self::Card => 'Credit Card',
            self::CashDeposit => 'Cash Deposit',
        };
    }

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}