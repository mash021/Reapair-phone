<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Older databases may have a partial `bookings` table (e.g. without `email`).
 * Adds missing columns expected by the API without dropping data.
 */
return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('bookings')) {
            return;
        }

        $add = static function (string $column, callable $callback): void {
            if (! Schema::hasColumn('bookings', $column)) {
                Schema::table('bookings', $callback);
            }
        };

        $add('service_id', function (Blueprint $table) {
            $table->unsignedBigInteger('service_id')->nullable()->index();
        });
        $add('customer_name', function (Blueprint $table) {
            $table->string('customer_name', 120)->nullable();
        });
        $add('email', function (Blueprint $table) {
            $table->string('email', 190)->nullable();
        });
        $add('phone', function (Blueprint $table) {
            $table->string('phone', 40)->nullable();
        });
        $add('device_model', function (Blueprint $table) {
            $table->string('device_model', 120)->nullable();
        });
        $add('issue_description', function (Blueprint $table) {
            $table->text('issue_description')->nullable();
        });
        $add('preferred_date', function (Blueprint $table) {
            $table->date('preferred_date')->nullable();
        });
        $add('preferred_time_slot', function (Blueprint $table) {
            $table->string('preferred_time_slot', 40)->nullable();
        });
        $add('status', function (Blueprint $table) {
            $table->string('status', 32)->default('pending');
        });
        $add('created_at', function (Blueprint $table) {
            $table->timestamp('created_at')->nullable();
        });
        $add('updated_at', function (Blueprint $table) {
            $table->timestamp('updated_at')->nullable();
        });
    }

    public function down(): void
    {
        // Intentionally non-destructive.
    }
};
