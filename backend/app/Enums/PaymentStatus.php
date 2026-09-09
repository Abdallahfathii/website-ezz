<?php

namespace App\Enums;

enum PaymentStatus: string
{
    case Pending = 'pending';
    case DepositPending = 'deposit_pending';
    case DepositPaid = 'deposit_paid';
    case Paid = 'paid';
    case Failed = 'failed';

    public function label(): string
    {
        return match ($this) {
            self::Pending => 'Pending',
            self::DepositPending => 'Deposit Pending',
            self::DepositPaid => 'Deposit Paid',
            self::Paid => 'Paid',
            self::Failed => 'Failed',
        };
    }

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}