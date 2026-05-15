<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('services') || Schema::hasColumn('services', 'price_estimate')) {
            return;
        }

        if (Schema::getConnection()->getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE services ADD COLUMN IF NOT EXISTS price_estimate varchar(64)');

            return;
        }

        Schema::table('services', function (Blueprint $table) {
            $table->string('price_estimate', 64)->nullable();
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('services') || ! Schema::hasColumn('services', 'price_estimate')) {
            return;
        }

        if (Schema::getConnection()->getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE services DROP COLUMN IF EXISTS price_estimate');

            return;
        }

        Schema::table('services', function (Blueprint $table) {
            $table->dropColumn('price_estimate');
        });
    }
};
