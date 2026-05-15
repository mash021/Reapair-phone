<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Legacy bookings schemas often use NOT NULL customer_phone; the public form may omit it.
 * Make the column nullable so optional phone stays optional.
 */
return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('bookings') || ! Schema::hasColumn('bookings', 'customer_phone')) {
            return;
        }

        if (Schema::getConnection()->getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE bookings ALTER COLUMN customer_phone DROP NOT NULL');

            return;
        }

        try {
            DB::statement('ALTER TABLE bookings MODIFY customer_phone VARCHAR(40) NULL');
        } catch (\Throwable) {
            // SQLite / others: ignore if unsupported
        }
    }

    public function down(): void
    {
        // Intentionally non-destructive.
    }
};
